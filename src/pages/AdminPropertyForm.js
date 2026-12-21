// import React, { useEffect, useMemo, useState } from 'react';
// import { Link, useNavigate, useParams } from 'react-router-dom';
// import { ArrowLeft, ImagePlus, Video, X } from 'lucide-react';
// import { CITIES } from '../components/LocationSlider';
// import { api, media, uploadMedia } from '../api';
// const MAX_WORDS = 1000;
// const MAX_IMAGES = 10;
// const MAX_VIDEOS = 3;
// const countWords = (s) => s.trim().split(/\s+/).filter(Boolean).length;
// export default function AdminPropertyForm() {
//   const { id } = useParams();
//   const editing = Boolean(id);
//   const nav = useNavigate();
//   const [form, setForm] = useState({
//     title: '',
//     description: '',
//     price: '',
//     location: '',
//     propertyType: 'Plot',
//     soldOut: false,
//   });
//   const [keepImages, setKeepImages] = useState([]);
//   const [keepVideos, setKeepVideos] = useState([]);
//   const [newImages, setNewImages] = useState([]); // File[]
//   const [newVideos, setNewVideos] = useState([]); // File[]
//   const [error, setError] = useState('');
//   const [busy, setBusy] = useState(false);
//   const [status, setStatus] = useState('');
//   useEffect(() => {
//     if (!editing) return;
//     api.get(id).then((p) => {
//       setForm({
//         title: p.title,
//         description: p.description,
//         price: p.price,
//         location: p.location || '',
//         propertyType: p.propertyType,
//         soldOut: p.soldOut,
//       });
//       setKeepImages(p.images);
//       setKeepVideos(p.videos);
//     }).catch((e) => setError(e.message));
//   }, [id, editing]);
//   const words = useMemo(() => countWords(form.description), [form.description]);
//   const imageTotal = keepImages.length + newImages.length;
//   const videoTotal = keepVideos.length + newVideos.length;
//   const previews = useMemo(() => newImages.map((f) => URL.createObjectURL(f)), [newImages]);
//   useEffect(() => () => previews.forEach(URL.revokeObjectURL), [previews]);
//   const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
//   const addImages = (e) => {
//     const files = Array.from(e.target.files);
//     e.target.value = '';
//     if (imageTotal + files.length > MAX_IMAGES) {
//       setError(`You can upload a maximum of ${MAX_IMAGES} photos.`);
//       return;
//     }
//     setError('');
//     setNewImages((prev) => [...prev, ...files]);
//   };
//   const addVideos = (e) => {
//     const files = Array.from(e.target.files);
//     e.target.value = '';
//     if (videoTotal + files.length > MAX_VIDEOS) {
//       setError(`You can upload a maximum of ${MAX_VIDEOS} videos.`);
//       return;
//     }
//     setError('');
//     setNewVideos((prev) => [...prev, ...files]);
//   };
//   const submit = async (e) => {
//     e.preventDefault();
//     setError('');
//     if (words > MAX_WORDS) return setError(`Description is ${words} words. The limit is ${MAX_WORDS}.`);
//     if (Number(form.price) < 0 || form.price === '') return setError('Please enter a valid price.');
//     if (videoTotal > 0 && videoTotal < 2 && !window.confirm('You have uploaded fewer than 2 videos. Continue anyway?')) return;
//     setBusy(true);
//     try {
//       const uploadedImages = [];
//       for (let i = 0; i < newImages.length; i++) {
//         setStatus(`Uploading photo ${i + 1} of ${newImages.length}...`);
//         uploadedImages.push(await uploadMedia(newImages[i]));
//       }
//       const uploadedVideos = [];
//       for (let i = 0; i < newVideos.length; i++) {
//         setStatus(`Uploading video ${i + 1} of ${newVideos.length} (0%)...`);
//         uploadedVideos.push(
//           await uploadMedia(newVideos[i], (pct) =>
//             setStatus(`Uploading video ${i + 1} of ${newVideos.length} (${pct}%)...`)
//           )
//         );
//       }
//       setStatus('Saving property...');
//       const payload = {
//         ...form,
//         price: Number(form.price),
//         images: [...keepImages, ...uploadedImages],
//         videos: [...keepVideos, ...uploadedVideos],
//       };
//       if (editing) await api.update(id, payload);
//       else await api.create(payload);
//       nav('/admin');
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setBusy(false);
//       setStatus('');
//     }
//   };
//   return (
//     <div className="admin">
//       <header className="admin-bar">
//         <div className="container admin-bar-inner">
//           <Link to="/admin" className="btn btn-ghost"><ArrowLeft size={16} /> Back</Link>
//           <h3 className="admin-title">{editing ? 'Edit Property' : 'Add Property'}</h3>
//         </div>
//       </header>
//       <form className="container admin-body form-card" onSubmit={submit}>
//         {error && <div className="alert">{error}</div>}
//         <div className="field">
//           <label>Property Title *</label>
//           <input value={form.title} onChange={set('title')} required maxLength={200} placeholder="e.g. DTCP Approved Residential Plot" />
//         </div>
//         <div className="row2">
//           <div className="field">
//             <label>Price (₹) *</label>
//             <input type="number" min="0" value={form.price} onChange={set('price')} required placeholder="2500000" />
//           </div>
//           <div className="field">
//             <label>Property Type</label>
//             <select value={form.propertyType} onChange={set('propertyType')}>
//               <option>Plot</option>
//               <option>Villa</option>
//               <option>Apartment</option>
//               <option>House</option>
//               <option>Commercial</option>
//             </select>
//           </div>
//         </div>
//         <div className="field">
//           <label>Location</label>
//           <select value={form.location} onChange={set('location')}>
//             <option value="">Select location</option>
//             {form.location && !CITIES.includes(form.location) && <option>{form.location}</option>}
//             {CITIES.map((c) => <option key={c}>{c}</option>)}
//           </select>
//         </div>
//         <div className="field">
//           <label>
//             Description * <span className={`counter ${words > MAX_WORDS ? 'over' : ''}`}>{words} / {MAX_WORDS} words</span>
//           </label>
//           <textarea rows={10} value={form.description} onChange={set('description')} required placeholder="Describe the property in detail..." />
//         </div>
//         {/* Photos */}
//         <div className="field">
//           <label>Photos <span className="counter">{imageTotal} / {MAX_IMAGES}</span></label>
//           <div className="media-grid">
//             {keepImages.map((u) => (
//               <div className="media-item" key={u}>
//                 <img src={media(u)} alt="" />
//                 <button type="button" onClick={() => setKeepImages(keepImages.filter((x) => x !== u))}><X size={14} /></button>
//               </div>
//             ))}
//             {previews.map((src, i) => (
//               <div className="media-item" key={src}>
//                 <img src={src} alt="" />
//                 <button type="button" onClick={() => setNewImages(newImages.filter((_, idx) => idx !== i))}><X size={14} /></button>
//               </div>
//             ))}
//             {imageTotal < MAX_IMAGES && (
//               <label className="media-add">
//                 <ImagePlus size={24} />
//                 <span>Add photos</span>
//                 <input type="file" accept="image/*" multiple hidden onChange={addImages} />
//               </label>
//             )}
//           </div>
//         </div>
//         {/* Videos */}
//         <div className="field">
//           <label>Videos (2 to 3 recommended) <span className="counter">{videoTotal} / {MAX_VIDEOS}</span></label>
//           <div className="video-list">
//             {keepVideos.map((u) => (
//               <div className="video-row" key={u}>
//                 <Video size={16} /> <span>{u.split('/').pop()}</span>
//                 <button type="button" onClick={() => setKeepVideos(keepVideos.filter((x) => x !== u))}><X size={14} /></button>
//               </div>
//             ))}
//             {newVideos.map((f, i) => (
//               <div className="video-row" key={f.name + i}>
//                 <Video size={16} /> <span>{f.name} ({(f.size / 1048576).toFixed(1)} MB)</span>
//                 <button type="button" onClick={() => setNewVideos(newVideos.filter((_, idx) => idx !== i))}><X size={14} /></button>
//               </div>
//             ))}
//           </div>
//           {videoTotal < MAX_VIDEOS && (
//             <label className="btn btn-outline-navy">
//               <Video size={16} /> Add videos
//               <input type="file" accept="video/*" multiple hidden onChange={addVideos} />
//             </label>
//           )}
//         </div>
//         <div className="field sold-field">
//           <label className="switch">
//             <input type="checkbox" checked={form.soldOut} onChange={(e) => setForm({ ...form, soldOut: e.target.checked })} />
//             <span className="slider" />
//           </label>
//           <span>Mark as <b>Sold Out</b></span>
//         </div>
//         <div className="form-actions">
//           <Link to="/admin" className="btn btn-ghost-dark">Cancel</Link>
//           <button className="btn btn-gold" disabled={busy}>{busy ? status || 'Saving...' : editing ? 'Update Property' : 'Save Property'}</button>
//         </div>
//       </form>
//     </div>
//   );
// }
import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ImagePlus, Video, X } from 'lucide-react';
import { CITIES } from '../components/LocationSlider';
import { api, media, uploadMedia } from '../api';
const MAX_WORDS = 1000;
const MAX_IMAGES = 10;
const MAX_VIDEOS = 3;
const countWords = (s) => s.trim().split(/\s+/).filter(Boolean).length;
export default function AdminPropertyForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const nav = useNavigate();
  const [form, setForm] = useState({
    title: '',
    titleTa: '',
    titleHi: '',
    descriptionTa: '',
    descriptionHi: '',
    description: '',
    price: '',
    location: '',
    propertyType: 'Plot',
    soldOut: false,
  });
  const [keepImages, setKeepImages] = useState([]);
  const [keepVideos, setKeepVideos] = useState([]);
  const [newImages, setNewImages] = useState([]); // File[]
  const [newVideos, setNewVideos] = useState([]); // File[]
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!editing) return;
    api.get(id).then((p) => {
      setForm({
        title: p.title,
        titleTa: p.titleTa || '',
        titleHi: p.titleHi || '',
        descriptionTa: p.descriptionTa || '',
        descriptionHi: p.descriptionHi || '',
        description: p.description,
        price: p.price,
        location: p.location || '',
        propertyType: p.propertyType,
        soldOut: p.soldOut,
      });
      setKeepImages(p.images);
      setKeepVideos(p.videos);
    }).catch((e) => setError(e.message));
  }, [id, editing]);
  const words = useMemo(() => countWords(form.description), [form.description]);
  const imageTotal = keepImages.length + newImages.length;
  const videoTotal = keepVideos.length + newVideos.length;
  const previews = useMemo(() => newImages.map((f) => URL.createObjectURL(f)), [newImages]);
  useEffect(() => () => previews.forEach(URL.revokeObjectURL), [previews]);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const addImages = (e) => {
    const files = Array.from(e.target.files);
    e.target.value = '';
    if (imageTotal + files.length > MAX_IMAGES) {
      setError(`You can upload a maximum of ${MAX_IMAGES} photos.`);
      return;
    }
    setError('');
    setNewImages((prev) => [...prev, ...files]);
  };
  const addVideos = (e) => {
    const files = Array.from(e.target.files);
    e.target.value = '';
    if (videoTotal + files.length > MAX_VIDEOS) {
      setError(`You can upload a maximum of ${MAX_VIDEOS} videos.`);
      return;
    }
    setError('');
    setNewVideos((prev) => [...prev, ...files]);
  };
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (words > MAX_WORDS) return setError(`Description is ${words} words. The limit is ${MAX_WORDS}.`);
    if (Number(form.price) < 0 || form.price === '') return setError('Please enter a valid price.');
    if (videoTotal > 0 && videoTotal < 2 && !window.confirm('You have uploaded fewer than 2 videos. Continue anyway?')) return;
    setBusy(true);
    try {
      const uploadedImages = [];
      for (let i = 0; i < newImages.length; i++) {
        setStatus(`Uploading photo ${i + 1} of ${newImages.length}...`);
        uploadedImages.push(await uploadMedia(newImages[i]));
      }
      const uploadedVideos = [];
      for (let i = 0; i < newVideos.length; i++) {
        setStatus(`Uploading video ${i + 1} of ${newVideos.length} (0%)...`);
        uploadedVideos.push(
          await uploadMedia(newVideos[i], (pct) =>
            setStatus(`Uploading video ${i + 1} of ${newVideos.length} (${pct}%)...`)
          )
        );
      }
      setStatus('Saving property...');
      const payload = {
        ...form,
        price: Number(form.price),
        images: [...keepImages, ...uploadedImages],
        videos: [...keepVideos, ...uploadedVideos],
      };
      if (editing) await api.update(id, payload);
      else await api.create(payload);
      nav('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
      setStatus('');
    }
  };
  return (
    <div className="admin">
      <header className="admin-bar">
        <div className="container admin-bar-inner">
          <Link to="/admin" className="btn btn-ghost"><ArrowLeft size={16} /> Back</Link>
          <h3 className="admin-title">{editing ? 'Edit Property' : 'Add Property'}</h3>
        </div>
      </header>
      <form className="container admin-body form-card" onSubmit={submit}>
        {error && <div className="alert">{error}</div>}
        <div className="field">
          <label>Property Title *</label>
          <input value={form.title} onChange={set('title')} required maxLength={200} placeholder="e.g. DTCP Approved Residential Plot" />
        </div>
        <div className="field">
          <label>Title in Tamil</label>
          <input value={form.titleTa} onChange={set('titleTa')} maxLength={200} placeholder="தலைப்பு" />
        </div>
        <div className="field">
          <label>Title in Hindi</label>
          <input value={form.titleHi} onChange={set('titleHi')} maxLength={200} placeholder="शीर्षक" />
        </div>
        <div className="row2">
          <div className="field">
            <label>Price (₹) *</label>
            <input type="number" min="0" value={form.price} onChange={set('price')} required placeholder="2500000" />
          </div>
          <div className="field">
            <label>Property Type</label>
            <select value={form.propertyType} onChange={set('propertyType')}>
              <option>Plot</option>
              <option>Villa</option>
              <option>Apartment</option>
              <option>House</option>
              <option>Commercial</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label>Location</label>
          <select value={form.location} onChange={set('location')}>
            <option value="">Select location</option>
            {form.location && !CITIES.includes(form.location) && <option>{form.location}</option>}
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="field">
          <label>
            Description * <span className={`counter ${words > MAX_WORDS ? 'over' : ''}`}>{words} / {MAX_WORDS} words</span>
          </label>
          <textarea rows={10} value={form.description} onChange={set('description')} required placeholder="Describe the property in detail..." />
        </div>
        <div className="field">
          <label>Description in Tamil</label>
          <textarea rows={6} value={form.descriptionTa} onChange={set('descriptionTa')} maxLength={10000} placeholder="விவரம்" />
        </div>
        <div className="field">
          <label>Description in Hindi</label>
          <textarea rows={6} value={form.descriptionHi} onChange={set('descriptionHi')} maxLength={10000} placeholder="विवरण" />
        </div>
        {/* Photos */}
        <div className="field">
          <label>Photos <span className="counter">{imageTotal} / {MAX_IMAGES}</span></label>
          <div className="media-grid">
            {keepImages.map((u) => (
              <div className="media-item" key={u}>
                <img src={media(u)} alt="" />
                <button type="button" onClick={() => setKeepImages(keepImages.filter((x) => x !== u))}><X size={14} /></button>
              </div>
            ))}
            {previews.map((src, i) => (
              <div className="media-item" key={src}>
                <img src={src} alt="" />
                <button type="button" onClick={() => setNewImages(newImages.filter((_, idx) => idx !== i))}><X size={14} /></button>
              </div>
            ))}
            {imageTotal < MAX_IMAGES && (
              <label className="media-add">
                <ImagePlus size={24} />
                <span>Add photos</span>
                <input type="file" accept="image/*" multiple hidden onChange={addImages} />
              </label>
            )}
          </div>
        </div>
        {/* Videos */}
        <div className="field">
          <label>Videos (2 to 3 recommended) <span className="counter">{videoTotal} / {MAX_VIDEOS}</span></label>
          <div className="video-list">
            {keepVideos.map((u) => (
              <div className="video-row" key={u}>
                <Video size={16} /> <span>{u.split('/').pop()}</span>
                <button type="button" onClick={() => setKeepVideos(keepVideos.filter((x) => x !== u))}><X size={14} /></button>
              </div>
            ))}
            {newVideos.map((f, i) => (
              <div className="video-row" key={f.name + i}>
                <Video size={16} /> <span>{f.name} ({(f.size / 1048576).toFixed(1)} MB)</span>
                <button type="button" onClick={() => setNewVideos(newVideos.filter((_, idx) => idx !== i))}><X size={14} /></button>
              </div>
            ))}
          </div>
          {videoTotal < MAX_VIDEOS && (
            <label className="btn btn-outline-navy">
              <Video size={16} /> Add videos
              <input type="file" accept="video/*" multiple hidden onChange={addVideos} />
            </label>
          )}
        </div>
        <div className="field sold-field">
          <label className="switch">
            <input type="checkbox" checked={form.soldOut} onChange={(e) => setForm({ ...form, soldOut: e.target.checked })} />
            <span className="slider" />
          </label>
          <span>Mark as <b>Sold Out</b></span>
        </div>
        <div className="form-actions">
          <Link to="/admin" className="btn btn-ghost-dark">Cancel</Link>
          <button className="btn btn-gold" disabled={busy}>{busy ? status || 'Saving...' : editing ? 'Update Property' : 'Save Property'}</button>
        </div>
      </form>
    </div>
  );
}