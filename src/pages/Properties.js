// import React, { useEffect, useState } from 'react';
// import { useSearchParams } from 'react-router-dom';
// import { api } from '../api';
// import PropertyCard from '../components/PropertyCard';
// import { CITIES } from '../components/LocationSlider';
// const css = `
// .page-hero.p-banner { background: linear-gradient(rgba(7,28,64,.78), rgba(11,42,91,.7)), url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80') center/cover; }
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
//       <section className="page-hero p-banner">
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
const TYPES = ['Any', 'Plot', 'Villa', 'Apartment', 'House', 'Commercial'];
const css = `
.page-hero.p-banner { display: flex; flex-direction: column; justify-content: center; text-align: center; min-height: 240px; padding: 36px 0;
  background: linear-gradient(rgba(11,42,91,.85), rgba(11,42,91,.75)), url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80') center/cover; }
.p-body { background: var(--bg); padding: 28px 0 64px; min-height: 420px; }
.p-filters { background: var(--white); padding: 20px; border-radius: 12px; box-shadow: var(--shadow); border-top: 4px solid var(--gold); }
.p-fields { display: grid; grid-template-columns: 2fr 1fr; gap: 12px; }
.p-fields input, .p-fields select { width: 100%; min-width: 0; padding: 13px 14px; border: 1px solid #d5dcea; border-radius: 8px; background: var(--white); color: var(--text); font: inherit; }
.p-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.p-chips button { padding: 8px 20px; border: 1px solid #d5dcea; border-radius: 40px; background: var(--white); color: var(--navy); font: inherit; font-weight: 600; cursor: pointer; }
.p-chips button:hover { border-color: var(--gold); }
.p-chips button[aria-pressed="true"] { background: var(--navy); border-color: var(--navy); color: var(--white); }
.p-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin: 28px 0 18px; color: var(--navy); }
.p-head h2 { font-size: 22px; }
.p-clear { background: none; border: 0; color: var(--navy); font: inherit; text-decoration: underline; cursor: pointer; }
.p-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr)); gap: 24px; }
.p-empty { text-align: center; padding: 48px 16px; background: var(--white); border-radius: 12px; }
@media (max-width: 640px) { .p-fields { grid-template-columns: 1fr; } }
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
  const filtered = type !== 'Any' || search || city;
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
            <div className="p-fields">
              <input aria-label="Search" placeholder="Search by title or location" value={search} onChange={(e) => update('search', e.target.value)} />
              <select aria-label="Location" value={city} onChange={(e) => update('city', e.target.value)}>
                <option value="">All locations</option>
                {CITIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="p-chips" role="group" aria-label="Property type">
              {TYPES.map((t) => (
                <button key={t} type="button" aria-pressed={type === t} onClick={() => update('type', t)}>
                  {t === 'Any' ? 'All types' : t}
                </button>
              ))}
            </div>
          </div>
          <div className="p-head">
            <h2>{loading ? 'Loading properties...' : `${shown.length} ${shown.length === 1 ? 'property' : 'properties'} found`}</h2>
            {filtered && <button type="button" className="p-clear" onClick={() => setParams({})}>Clear filters</button>}
          </div>
          {!loading && (shown.length === 0 ? (
            <p className="p-empty">No properties match your search. Try another type or location.</p>
          ) : (
            <div className="p-grid">{shown.map((p) => <PropertyCard key={p._id} property={p} />)}</div>
          ))}
        </div>
      </section>
    </>
  );
}