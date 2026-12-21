// import React, { useEffect, useState } from 'react';
// import { useSearchParams } from 'react-router-dom';
// import { api } from '../api';
// import PropertyCard from '../components/PropertyCard';
// import { CITIES } from '../components/LocationSlider';
// const css = `
// .p-body { background: var(--bg); padding: 0 0 56px; min-height: 420px; }
// .p-filters { display: flex; flex-wrap: wrap; gap: 12px; max-width: 920px; margin: -34px auto 32px; position: relative; background: var(--white); padding: 14px; border-radius: var(--radius); box-shadow: var(--shadow); }
// .p-filters input, .p-filters select { padding: 12px 14px; border: 1px solid #d5dcea; border-radius: 8px; background: var(--white); color: var(--text); }
// .p-filters input { flex: 2 1 240px; min-width: 0; }
// .p-filters select { flex: 1 1 160px; }
// .p-grid { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; }
// .p-grid > * { width: 360px; max-width: 100%; }
// `;
// export default function Properties() {
//   const [params, setParams] = useSearchParams();
//   const [list, setList] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const type = params.get('type') || 'Any';
//   const search = params.get('search') || '';
//   const city = params.get('city') || '';
//   useEffect(() => {
//     setLoading(true);
//     api.list({ type, search }).then(setList).catch(() => setList([])).finally(() => setLoading(false));
//   }, [type, search]);
//   const update = (key, value) => {
//     const next = new URLSearchParams(params);
//     if (!value || value === 'Any') next.delete(key);
//     else next.set(key, value);
//     setParams(next);
//   };
//   const shown = list.filter((p) => !city || (p.location || '').toLowerCase().includes(city.toLowerCase()));
//   return (
//     <>
//       <style>{css}</style>
//       <section className="page-hero">
//         <div className="container">
//           <h1>Our <span>Properties</span></h1>
//           <p>Plots, villas, apartments, houses and commercial spaces</p>
//         </div>
//       </section>
//       <section className="p-body">
//         <div className="container">
//           <div className="p-filters">
//             <input aria-label="Search" placeholder="Search by title or location" value={search} onChange={(e) => update('search', e.target.value)} />
//             <select aria-label="Location" value={city} onChange={(e) => update('city', e.target.value)}>
//               <option value="">All locations</option>
//               {CITIES.map((c) => <option key={c}>{c}</option>)}
//             </select>
//             <select aria-label="Property type" value={type} onChange={(e) => update('type', e.target.value)}>
//               {['Any', 'Plot', 'Villa', 'Apartment', 'House', 'Commercial'].map((t) => <option key={t}>{t}</option>)}
//             </select>
//           </div>
//           {loading ? (
//             <p className="center muted">Loading...</p>
//           ) : shown.length === 0 ? (
//             <p className="center muted">No properties match your search.</p>
//           ) : (
//             <div className="p-grid">{shown.map((p) => <PropertyCard key={p._id} property={p} />)}</div>
//           )}
//         </div>
//       </section>
//     </>
//   );
// }

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import PropertyCard from '../components/PropertyCard';
import { CITIES } from '../components/LocationSlider';
const css = `
.page-hero.p-banner { background: linear-gradient(rgba(7,28,64,.78), rgba(11,42,91,.7)), url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80') center/cover; }
.p-body { background: var(--bg); padding: 0 0 56px; min-height: 420px; }
.p-filters { display: flex; flex-wrap: wrap; gap: 12px; max-width: 920px; margin: -34px auto 32px; position: relative; background: var(--white); padding: 14px; border-radius: var(--radius); box-shadow: var(--shadow); }
.p-filters input, .p-filters select { padding: 12px 14px; border: 1px solid #d5dcea; border-radius: 8px; background: var(--white); color: var(--text); }
.p-filters input { flex: 2 1 240px; min-width: 0; }
.p-filters select { flex: 1 1 160px; }
.p-grid { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; }
.p-grid > * { width: 360px; max-width: 100%; }
`;
export default function Properties() {
  const [params, setParams] = useSearchParams();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const type = params.get('type') || 'Any';
  const search = params.get('search') || '';
  const city = params.get('city') || '';
  useEffect(() => {
    setLoading(true);
    api.list({ type, search }).then(setList).catch(() => setList([])).finally(() => setLoading(false));
  }, [type, search]);
  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'Any') next.delete(key);
    else next.set(key, value);
    setParams(next);
  };
  const shown = list.filter((p) => !city || (p.location || '').toLowerCase().includes(city.toLowerCase()));
  return (
    <>
      <style>{css}</style>
      <section className="page-hero p-banner">
        <div className="container">
          <h1>Our <span>Properties</span></h1>
          <p>Plots, villas, apartments, houses and commercial spaces</p>
        </div>
      </section>
      <section className="p-body">
        <div className="container">
          <div className="p-filters">
            <input aria-label="Search" placeholder="Search by title or location" value={search} onChange={(e) => update('search', e.target.value)} />
            <select aria-label="Location" value={city} onChange={(e) => update('city', e.target.value)}>
              <option value="">All locations</option>
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select aria-label="Property type" value={type} onChange={(e) => update('type', e.target.value)}>
              {['Any', 'Plot', 'Villa', 'Apartment', 'House', 'Commercial'].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          {loading ? (
            <p className="center muted">Loading...</p>
          ) : shown.length === 0 ? (
            <p className="center muted">No properties match your search.</p>
          ) : (
            <div className="p-grid">{shown.map((p) => <PropertyCard key={p._id} property={p} />)}</div>
          )}
        </div>
      </section>
    </>
  );
}