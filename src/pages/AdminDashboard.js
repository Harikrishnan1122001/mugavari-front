// import React, { useEffect, useState, useCallback } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { Plus, Pencil, Trash2, LogOut, Home as HomeIcon } from 'lucide-react';
// import { api, media, inr } from '../api';
// export default function AdminDashboard() {
//   const nav = useNavigate();
//   const [list, setList] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [q, setQ] = useState('');
//   const [show, setShow] = useState('all');
//   const [newLeads, setNewLeads] = useState(0);
//   useEffect(() => {
//     api.leads().then((l) => setNewLeads(l.filter((x) => x.status === 'New').length)).catch((e) => setError(e.message));
//   }, []);
//   const load = useCallback(() => {
//     setLoading(true);
//     api.list().then(setList).catch((e) => setError(e.message)).finally(() => setLoading(false));
//   }, []);
//   useEffect(load, [load]);
//   const logout = () => {
//     localStorage.removeItem('admin_token');
//     nav('/admin/login');
//   };
//   const toggle = async (id) => {
//     try {
//       const updated = await api.toggleSold(id);
//       setList((l) => l.map((p) => (p._id === id ? updated : p)));
//     } catch (e) {
//       alert(e.message);
//     }
//   };
//   const remove = async (p) => {
//     if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
//     try {
//       await api.remove(p._id);
//       setList((l) => l.filter((x) => x._id !== p._id));
//     } catch (e) {
//       alert(e.message);
//     }
//   };
//   const sold = list.filter((p) => p.soldOut).length;
//   const value = list.filter((p) => !p.soldOut).reduce((sum, p) => sum + p.price, 0);
//   const rows = list.filter((p) =>
//     `${p.title} ${p.location} ${p.propertyType}`.toLowerCase().includes(q.toLowerCase()) &&
//     (show === 'all' || p.soldOut === (show === 'sold')));
//   return (
//     <div className="admin">
//       <header className="admin-bar">
//         <div className="container admin-bar-inner">
//           <div className="logo light"><HomeIcon size={24} /> <span>YOUR <b>REALTY</b></span> <em>Admin</em></div>
//           <div className="admin-actions">
//             <Link to="/admin/leads" className="btn btn-ghost">Enquiries</Link>
//             <a href="/" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">View Site</a>
//             <button className="btn btn-ghost" onClick={logout}><LogOut size={16} /> Logout</button>
//           </div>
//         </div>
//       </header>
//       <div className="container admin-body">
//         <div className="admin-head">
//           <h2>Properties</h2>
//           <Link to="/admin/new" className="btn btn-gold"><Plus size={16} /> Add Property</Link>
//         </div>
//         <div className="stat-row">
//           <div className="stat"><b>{list.length}</b><span>Total</span></div>
//           <div className="stat"><b>{list.length - sold}</b><span>Available</span></div>
//           <div className="stat"><b>{sold}</b><span>Sold Out</span></div>
//           <div className="stat"><b>{inr(value)}</b><span>Available inventory value</span></div>
//           <Link to="/admin/leads" className="stat"><b>{newLeads}</b><span>New enquiries</span></Link>
//         </div>
//         {error && <div className="alert">{error}</div>}
//         <div className="toolbar">
//           <input placeholder="Search title, location or type" value={q} onChange={(e) => setQ(e.target.value)} />
//           <select value={show} onChange={(e) => setShow(e.target.value)}>
//             <option value="all">All properties</option>
//             <option value="available">Available</option>
//             <option value="sold">Sold out</option>
//           </select>
//         </div>
//         {loading ? (
//           <p className="muted">Loading...</p>
//         ) : list.length === 0 ? (
//           <div className="empty">No properties yet. Click “Add Property” to create your first listing.</div>
//         ) : (
//           <div className="table-wrap">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>Property</th>
//                   <th>Type</th>
//                   <th>Price</th>
//                   <th>Media</th>
//                   <th>Sold Out</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {rows.map((p) => (
//                   <tr key={p._id}>
//                     <td>
//                       <div className="row-prop">
//                         {p.images[0] ? <img src={media(p.images[0])} alt="" /> : <div className="thumb-empty" />}
//                         <div>
//                           <b>{p.title}</b>
//                           <small>{p.location}</small>
//                         </div>
//                       </div>
//                     </td>
//                     <td>{p.propertyType}</td>
//                     <td>{inr(p.price)}</td>
//                     <td>{p.images.length} photos · {p.videos.length} videos</td>
//                     <td>
//                       <label className="switch">
//                         <input type="checkbox" checked={p.soldOut} onChange={() => toggle(p._id)} />
//                         <span className="slider" />
//                       </label>
//                     </td>
//                     <td>
//                       <div className="row-actions">
//                         <Link to={`/admin/edit/${p._id}`} className="icon-btn" title="Edit"><Pencil size={16} /></Link>
//                         <button className="icon-btn danger" title="Delete" onClick={() => remove(p)}><Trash2 size={16} /></button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Pencil, Trash2, LogOut } from 'lucide-react';
import { api, media, inr } from '../api';
export default function AdminDashboard() {
  const nav = useNavigate();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [show, setShow] = useState('all');
  const [newLeads, setNewLeads] = useState(0);
  useEffect(() => {
    api.leads().then((l) => setNewLeads(l.filter((x) => x.status === 'New').length)).catch((e) => setError(e.message));
  }, []);
  const load = useCallback(() => {
    setLoading(true);
    api.list().then(setList).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);
  useEffect(load, [load]);
  const logout = () => {
    localStorage.removeItem('admin_token');
    nav('/admin/login');
  };
  const toggle = async (id) => {
    try {
      const updated = await api.toggleSold(id);
      setList((l) => l.map((p) => (p._id === id ? updated : p)));
    } catch (e) {
      alert(e.message);
    }
  };
  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    try {
      await api.remove(p._id);
      setList((l) => l.filter((x) => x._id !== p._id));
    } catch (e) {
      alert(e.message);
    }
  };
  const sold = list.filter((p) => p.soldOut).length;
  const value = list.filter((p) => !p.soldOut).reduce((sum, p) => sum + p.price, 0);
  const rows = list.filter((p) =>
    `${p.title} ${p.location} ${p.propertyType}`.toLowerCase().includes(q.toLowerCase()) &&
    (show === 'all' || p.soldOut === (show === 'sold')));
  return (
    <div className="admin">
      <header className="admin-bar">
        <div className="container admin-bar-inner">
          <div className="logo light"><img src="/logo.png" alt="நம் முகவரி Real Estate" /> <em>Admin</em></div>
          <div className="admin-actions">
            <Link to="/admin/leads" className="btn btn-ghost">Enquiries</Link>
            <a href="/" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">View Site</a>
            <button className="btn btn-ghost" onClick={logout}><LogOut size={16} /> Logout</button>
          </div>
        </div>
      </header>
      <div className="container admin-body">
        <div className="admin-head">
          <h2>Properties</h2>
          <Link to="/admin/new" className="btn btn-gold"><Plus size={16} /> Add Property</Link>
        </div>
        <div className="stat-row">
          <div className="stat"><b>{list.length}</b><span>Total</span></div>
          <div className="stat"><b>{list.length - sold}</b><span>Available</span></div>
          <div className="stat"><b>{sold}</b><span>Sold Out</span></div>
          <div className="stat"><b>{inr(value)}</b><span>Available inventory value</span></div>
          <Link to="/admin/leads" className="stat"><b>{newLeads}</b><span>New enquiries</span></Link>
        </div>
        {error && <div className="alert">{error}</div>}
        <div className="toolbar">
          <input placeholder="Search title, location or type" value={q} onChange={(e) => setQ(e.target.value)} />
          <select value={show} onChange={(e) => setShow(e.target.value)}>
            <option value="all">All properties</option>
            <option value="available">Available</option>
            <option value="sold">Sold out</option>
          </select>
        </div>
        {loading ? (
          <p className="muted">Loading...</p>
        ) : list.length === 0 ? (
          <div className="empty">No properties yet. Click “Add Property” to create your first listing.</div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Media</th>
                  <th>Sold Out</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="row-prop">
                        {p.images[0] ? <img src={media(p.images[0])} alt="" /> : <div className="thumb-empty" />}
                        <div>
                          <b>{p.title}</b>
                          <small>{p.location}</small>
                        </div>
                      </div>
                    </td>
                    <td>{p.propertyType}</td>
                    <td>{inr(p.price)}</td>
                    <td>{p.images.length} photos · {p.videos.length} videos</td>
                    <td>
                      <label className="switch">
                        <input type="checkbox" checked={p.soldOut} onChange={() => toggle(p._id)} />
                        <span className="slider" />
                      </label>
                    </td>
                    <td>
                      <div className="row-actions">
                        <Link to={`/admin/edit/${p._id}`} className="icon-btn" title="Edit"><Pencil size={16} /></Link>
                        <button className="icon-btn danger" title="Delete" onClick={() => remove(p)}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}