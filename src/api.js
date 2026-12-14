export const API = (process.env.REACT_APP_API_URL || 'https://mugavari-bf5a.vercel.app/').replace(/\/$/, '');

// Media URLs are full Cloudinary URLs; keep a fallback for relative paths
export const media = (url) => (url && url.startsWith('http') ? url : `${API}${url}`);

export const inr = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n || 0);

const getToken = () => localStorage.getItem('admin_token');

async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  let body = options.body;
  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }
  const res = await fetch(`${API}${path}`, { ...options, headers, body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

const MB = 1024 * 1024;
const CHUNK = 20 * MB;

// Send one request (whole file or one chunk) with progress
function send(url, form, headers, onSent) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url);
    Object.entries(headers).forEach(([k, v]) => xhr.setRequestHeader(k, v));
    xhr.upload.onprogress = (e) => e.lengthComputable && onSent(e.loaded / e.total);
    xhr.onload = () => {
      let data = {};
      try { data = JSON.parse(xhr.responseText); } catch { /* not JSON */ }
      if (xhr.status >= 200 && xhr.status < 300) resolve(data);
      else reject(new Error(data.error?.message || 'Upload failed'));
    };
    xhr.onerror = () => reject(new Error('Network error during upload'));
    xhr.send(form);
  });
}

// Upload one file straight from the browser to Cloudinary.
// Our backend only signs the request (admin login required).
export async function uploadMedia(file, onProgress) {
  const isVideo = file.type.startsWith('video/');
  const limit = isVideo ? 100 : 10; // Cloudinary free plan limits (MB)
  if (file.size > limit * MB) throw new Error(`${file.name} is larger than ${limit} MB`);

  const { cloudName, apiKey, params } = await request('/api/upload/signature', { method: 'POST' });
  const url = `https://api.cloudinary.com/v1_1/${cloudName}/${isVideo ? 'video' : 'image'}/upload`;
  const uploadId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const chunked = file.size > CHUNK;
  let result;

  for (let start = 0; start < file.size; start += CHUNK) {
    const part = chunked ? file.slice(start, start + CHUNK) : file;
    const form = new FormData();
    form.append('file', part, file.name);
    form.append('api_key', apiKey);
    Object.entries(params).forEach(([k, v]) => form.append(k, v));
    const headers = chunked
      ? { 'X-Unique-Upload-Id': uploadId, 'Content-Range': `bytes ${start}-${start + part.size - 1}/${file.size}` }
      : {};
    result = await send(url, form, headers, (done) =>
      onProgress && onProgress(Math.round(((start + done * part.size) / file.size) * 100))
    );
  }
  return result.secure_url;
}

export const api = {
  login: (email, password) => request('/api/auth/login', { method: 'POST', body: { email, password } }),
  list: (params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null)).toString();
    return request(`/api/properties${qs ? `?${qs}` : ''}`);
  },
  get: (id) => request(`/api/properties/${id}`),
  create: (data) => request('/api/properties', { method: 'POST', body: data }),
  update: (id, data) => request(`/api/properties/${id}`, { method: 'PUT', body: data }),
  toggleSold: (id) => request(`/api/properties/${id}/sold`, { method: 'PATCH' }),
  remove: (id) => request(`/api/properties/${id}`, { method: 'DELETE' }),
};
