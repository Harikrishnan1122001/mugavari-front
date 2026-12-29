// import React, { useEffect, useRef, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { MapPin, Home as HomeIcon, Search, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
// import { api } from '../api';
// import PropertyCard from '../components/PropertyCard';
// const cities = ['Chennai', 'Madurai', 'Salem', 'Coimbatore', 'Tiruchirappalli', 'Dindigul', 'Tirunelveli', 'Erode'];
// const categories = [
//   { type: 'Plot', title: 'Residential Plots', sub: 'Build Your Future' },
//   { type: 'Villa', title: 'Modern Villas', sub: 'Live in Luxury' },
//   { type: 'Apartment', title: 'Apartments', sub: 'Modern Living, Better Life' },
//   { type: 'House', title: 'Independent Houses', sub: 'Comfortable Family Homes' },
//   { type: 'Commercial', title: 'Commercial Properties', sub: 'Space for Your Business' },
// ];
// const guides = ['Essential documents before buying land', 'Understanding DTCP approval', 'Understanding RERA registration',
//   'Patta and Chitta information', 'Property registration process', 'Home loan guidance', 'Real-estate investment tips'];
// const faqs = [
//   ['What is Naam Mugavari?', 'An online platform for discovering, buying, selling and renting properties.'],
//   ['Can I post my property?', 'Yes. Contact us with your property details to submit an advertisement.'],
//   ['What types of properties can I find?', 'Plots, houses, apartments, villas and commercial properties.'],
//   ['Can builders advertise their projects?', 'Yes. Builders and developers can enquire about advertising.'],
//   ['How can I contact a property owner?', 'Use the contact options on each property listing.'],
// ];
// const banners = ['photo-1613490493576-7fde63acd811', 'photo-1600585154340-be6161a56a0c', 'photo-1486406146926-c627a92ad1ab']
//   .map((id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80`);
// const css = `
// .hero.h-hero { position: relative; overflow: hidden; background: var(--navy); }
// .h-slide { position: absolute; inset: 0; background-size: cover; background-position: center; opacity: 0; transition: opacity 1s; }
// .h-slide.on { opacity: 1; }
// .h-hero .hero-inner { position: relative; }
// .h-dots { display: flex; gap: 10px; margin-top: 24px; }
// .h-dots button { width: 12px; height: 12px; padding: 0; border: 0; border-radius: 10px; background: rgba(255,255,255,.55); cursor: pointer; transition: width .3s; }
// .h-dots button[aria-current="true"] { width: 34px; background: var(--gold-light); }
// .h-sec { padding: 52px 0; } .h-alt { background: var(--bg); }
// .h-head { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; }
// .h-head h2, .h-title { color: var(--navy); font-size: 28px; } .h-title { margin-bottom: 18px; }
// .category-grid.h-cards { display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; margin-top: 32px; }
// .h-cards > * { flex: 0 1 calc((100% - 40px) / 3); min-width: 0; }
// .cat-house { background-image: url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=70'); }
// .cat-commercial { background-color: var(--navy); background-image: url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=70'); }
// .h-arrows { display: flex; gap: 8px; }
// .h-arrows button { width: 42px; height: 42px; border-radius: 50%; border: 0; background: var(--navy); color: var(--white); display: grid; place-items: center; cursor: pointer; }
// .h-track { display: flex; gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding: 4px 2px 22px; }
// .h-track::-webkit-scrollbar { display: none; }
// .h-item { flex: 0 0 calc((100% - 40px) / 3); min-width: 0; scroll-snap-align: start; }
// .h-item > * { display: block; height: 100%; }
// .h-two { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; align-items: start; }
// .h-list { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
// .h-list a { display: block; height: 100%; background: var(--white); border-radius: 8px; border-left: 3px solid var(--gold); padding: 12px 14px; font-size: 14px; }
// .h-faq { border-bottom: 1px solid #e2e7f0; padding: 12px 0; } .h-faq summary { cursor: pointer; font-weight: 600; }
// .h-cities { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
// .h-band { background: var(--navy); color: var(--white); padding: 36px 0; }
// .h-band .container { display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; }
// @media (max-width: 900px) { .h-cards > * { flex-basis: calc((100% - 20px) / 2); } .h-two { grid-template-columns: 1fr; } .h-item { flex-basis: calc((100% - 20px) / 2); } }
// @media (max-width: 600px) { .h-cards > * { flex-basis: 100%; } .h-item { flex-basis: 88%; } .h-list { grid-template-columns: 1fr; } .h-sec { padding: 36px 0; } }
// `;
// export default function Home() {
//   const nav = useNavigate();
//   const track = useRef(null);
//   const paused = useRef(false);
//   const [props, setProps] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState({ location: '', type: 'Any' });
//   useEffect(() => {
//     api.list().then(setProps).catch(() => {}).finally(() => setLoading(false));
//   }, []);
//   const slide = (dir) => {
//     const el = track.current;
//     if (!el || !el.firstChild) return;
//     const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
//     if (dir > 0 && end) el.scrollTo({ left: 0, behavior: 'smooth' });
//     else el.scrollBy({ left: dir * (el.firstChild.offsetWidth + 20), behavior: 'smooth' });
//   };
//   useEffect(() => {
//     if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
//     const id = setInterval(() => !paused.current && slide(1), 3500);
//     return () => clearInterval(id);
//   }, []);
//   const [banner, setBanner] = useState(0);
//   useEffect(() => {
//     if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
//     const id = setTimeout(() => setBanner((i) => (i + 1) % banners.length), 4000);
//     return () => clearTimeout(id);
//   }, [banner]);
//   const submit = (e) => {
//     e.preventDefault();
//     const p = new URLSearchParams();
//     if (search.location) p.set('search', search.location);
//     if (search.type !== 'Any') p.set('type', search.type);
//     nav(`/properties?${p.toString()}`);
//   };
//   const options = cities.map((c) => <option key={c}>{c}</option>);
//   const hold = (v) => () => { paused.current = v; };
//   return (
//     <>
//       <style>{css}</style>
//       <section className="hero h-hero">
//         {banners.map((url, i) => (
//           <div
//             key={url}
//             aria-hidden="true"
//             className={`h-slide ${i === banner ? 'on' : ''}`}
//             style={{ backgroundImage: `linear-gradient(100deg, rgba(7,28,64,.95), rgba(11,42,91,.75) 45%, rgba(11,42,91,.3)), url('${url}')` }}
//           />
//         ))}
//         <div className="container hero-inner">
//           <h1>Your Dream Property. <br />Your <span>Perfect Address.</span></h1>
//           <p className="hero-sub">Buy your dream home, sell your property or find the right investment – all in one place.</p>
//           <div className="hero-btns">
//             <Link to="/properties" className="btn btn-gold">Explore Properties <ArrowRight size={16} /></Link>
//             <Link to="/contact" className="btn btn-outline">Post Your Property – FREE</Link>
//           </div>
//           <div className="h-dots">
//             {banners.map((url, i) => (
//               <button type="button" key={url} aria-label={`Banner ${i + 1}`} aria-current={i === banner} onClick={() => setBanner(i)} />
//             ))}
//           </div>
//         </div>
//       </section>
//       <div className="container">
//         <form className="search-bar" onSubmit={submit}>
//           <label>
//             <MapPin size={20} />
//             <div>
//               <small>Location</small>
//               <select value={search.location} onChange={(e) => setSearch({ ...search, location: e.target.value })}>
//                 <option value="">All locations</option>
//                 {options}
//               </select>
//             </div>
//           </label>
//           <label>
//             <HomeIcon size={20} />
//             <div>
//               <small>Property Type</small>
//               <select value={search.type} onChange={(e) => setSearch({ ...search, type: e.target.value })}>
//                 {['Any', ...categories.map((c) => c.type)].map((t) => <option key={t}>{t}</option>)}
//               </select>
//             </div>
//           </label>
//           <button className="btn btn-gold" type="submit"><Search size={18} /> Search Properties</button>
//         </form>
//         <div className="category-grid h-cards">
//           {categories.map((c) => (
//             <Link key={c.type} to={`/properties?type=${c.type}`} className={`category cat-${c.type.toLowerCase()}`}>
//               <div className="category-bar">
//                 <div><h4>{c.title}</h4><small>{c.sub}</small></div>
//                 <span className="circle"><ArrowRight size={16} /></span>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </div>
//       <section className="h-sec">
//         <div className="container">
//           <div className="h-head">
//             <h2>Featured Listings</h2>
//             <div className="h-arrows">
//               <button type="button" aria-label="Previous" onClick={() => slide(-1)}><ChevronLeft /></button>
//               <button type="button" aria-label="Next" onClick={() => slide(1)}><ChevronRight /></button>
//             </div>
//           </div>
//           {loading && <p className="muted">Loading properties...</p>}
//           {!loading && props.length === 0 && <p className="muted">No properties listed yet. Please check back soon.</p>}
//           <div className="h-track" ref={track} onMouseEnter={hold(true)} onMouseLeave={hold(false)} onTouchStart={hold(true)} onFocus={hold(true)} onBlur={hold(false)}>
//             {props.slice(0, 9).map((p) => <div className="h-item" key={p._id}><PropertyCard property={p} /></div>)}
//           </div>
//           <Link to="/properties" className="btn btn-navy">View All Properties</Link>
//         </div>
//       </section>
//       <section className="h-sec h-alt center">
//         <div className="container">
//           <h2 className="h-title">Popular Locations</h2>
//           <div className="h-cities">
//             {cities.map((c) => <Link key={c} to={`/properties?search=${c}`} className="btn btn-outline-navy">{c}</Link>)}
//           </div>
//         </div>
//       </section>
//       <section className="h-band">
//         <div className="container">
//           <div><h2>Have a Property to Sell or Rent?</h2><p>Easy listing with photographs, location, pricing and enquiries.</p></div>
//           <Link to="/contact" className="btn btn-gold">Post Your Property – FREE</Link>
//         </div>
//       </section>
//       <section className="h-sec h-alt">
//         <div className="container h-two">
//           <div>
//             <h2 className="h-title">Real Estate Knowledge Centre</h2>
//             <ul className="h-list">{guides.map((g) => <li key={g}><Link to="/guide">{g}</Link></li>)}</ul>
//           </div>
//           <div>
//             <h2 className="h-title">Frequently Asked Questions</h2>
//             {faqs.map(([q, a]) => <details key={q} className="h-faq"><summary>{q}</summary><p>{a}</p></details>)}
//           </div>
//         </div>
//       </section>
//       <section className="h-sec">
//         <div className="container center">
//           <div>
//             <h2 className="h-title">About Naam Mugavari</h2>
//             <p>An online real-estate marketplace connecting buyers, sellers, owners, tenants, builders and professionals.</p>
//             <Link to="/about" className="btn btn-navy" style={{ marginTop: 16 }}>Know More About Us</Link>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Home as HomeIcon, Search, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../api';
import PropertyCard from '../components/PropertyCard';

const cities = ['Chennai', 'Madurai', 'Salem', 'Coimbatore', 'Tiruchirappalli', 'Dindigul', 'Tirunelveli', 'Erode'];
const categories = [
  { type: 'Plot', title: 'Residential Plots', sub: 'Build Your Future' },
  { type: 'Villa', title: 'Modern Villas', sub: 'Live in Luxury' },
  { type: 'Apartment', title: 'Apartments', sub: 'Modern Living, Better Life' },
  { type: 'House', title: 'Independent Houses', sub: 'Comfortable Family Homes' },
  { type: 'Commercial', title: 'Commercial Properties', sub: 'Space for Your Business' },
];
const guides = [
  'Essential documents before buying land',
  'Understanding DTCP approval',
  'Understanding RERA registration',
  'Patta and Chitta information',
  'Property registration process',
  'Home loan guidance',
  'Real-estate investment tips',
];
const faqs = [
  ['What is Naam Mugavari?', 'An online platform for discovering, buying, selling and renting properties.'],
  ['Can I post my property?', 'Yes. Contact us with your property details to submit an advertisement.'],
  ['What types of properties can I find?', 'Plots, houses, apartments, villas and commercial properties.'],
  ['Can builders advertise their projects?', 'Yes. Builders and developers can enquire about advertising.'],
  ['How can I contact a property owner?', 'Use the contact options on each property listing.'],
];
const banners = ['photo-1613490493576-7fde63acd811', 'photo-1600585154340-be6161a56a0c', 'photo-1486406146926-c627a92ad1ab']
  .map((id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80`);

const css = `
.hero.h-hero { position: relative; overflow: hidden; background: var(--navy); }
.h-slide { position: absolute; inset: 0; background-size: cover; background-position: center; opacity: 0; transition: opacity 1s; }
.h-slide.on { opacity: 1; }
.h-hero .hero-inner { position: relative; }
.h-dots { display: flex; gap: 10px; margin-top: 24px; }
.h-dots button { width: 12px; height: 12px; padding: 0; border: 0; border-radius: 10px; background: rgba(255,255,255,.55); cursor: pointer; transition: width .3s; }
.h-dots button[aria-current="true"] { width: 34px; background: var(--gold-light); }
.h-sec { padding: 52px 0; } .h-alt { background: var(--bg); }
.h-head { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; }
.h-head h2, .h-title { color: var(--navy); font-size: 28px; } .h-title { margin-bottom: 18px; }
.category-grid.h-cards { display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; margin-top: 32px; }
.h-cards > * { flex: 0 1 calc((100% - 40px) / 3); min-width: 0; }
.cat-house { background-image: url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=70'); }
.cat-commercial { background-color: var(--navy); background-image: url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=70'); }
.h-arrows { display: flex; gap: 8px; }
.h-arrows button { width: 42px; height: 42px; border-radius: 50%; border: 0; background: var(--navy); color: var(--white); display: grid; place-items: center; cursor: pointer; }
.h-track { display: flex; gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding: 4px 2px 22px; }
.h-track::-webkit-scrollbar { display: none; }
.h-item { flex: 0 0 calc((100% - 40px) / 3); min-width: 0; scroll-snap-align: start; }
.h-item > * { display: block; height: 100%; }
.h-two { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; align-items: start; }
.h-list { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.h-list a { display: block; height: 100%; background: var(--white); border-radius: 8px; border-left: 3px solid var(--gold); padding: 12px 14px; font-size: 14px; }
.h-faq { border-bottom: 1px solid #e2e7f0; padding: 12px 0; } .h-faq summary { cursor: pointer; font-weight: 600; }
.h-cities { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.h-cities .btn { width: 100%; justify-content: center; padding: 12px 10px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.h-band { background: var(--navy); color: var(--white); padding: 36px 0; }
.h-band .container { display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; }
@media (max-width: 900px) {
  .h-cards > * { flex-basis: calc((100% - 20px) / 2); }
  .h-two { grid-template-columns: 1fr; }
  .h-item { flex-basis: calc((100% - 20px) / 2); }
  .h-cities { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .h-cards > * { flex-basis: 100%; }
  .h-item { flex-basis: 88%; }
  .h-list { grid-template-columns: 1fr; }
  .h-sec { padding: 36px 0; }
  .h-cities { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .h-cities .btn { font-size: 12.5px; padding: 11px 6px; }
}
`;

export default function Home() {
  const nav = useNavigate();
  const track = useRef(null);
  const paused = useRef(false);
  const [props, setProps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState({ location: '', type: 'Any' });

  useEffect(() => {
    api.list().then(setProps).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const slide = (dir) => {
    const el = track.current;
    if (!el || !el.firstChild) return;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
    if (dir > 0 && end) el.scrollTo({ left: 0, behavior: 'smooth' });
    else el.scrollBy({ left: dir * (el.firstChild.offsetWidth + 20), behavior: 'smooth' });
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => !paused.current && slide(1), 3500);
    return () => clearInterval(id);
  }, []);

  const [banner, setBanner] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setTimeout(() => setBanner((i) => (i + 1) % banners.length), 4000);
    return () => clearTimeout(id);
  }, [banner]);

  const submit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (search.location) p.set('search', search.location);
    if (search.type !== 'Any') p.set('type', search.type);
    nav(`/properties?${p.toString()}`);
  };

  const options = cities.map((c) => <option key={c}>{c}</option>);
  const hold = (v) => () => { paused.current = v; };

  return (
    <>
      <style>{css}</style>
      <section className="hero h-hero">
        {banners.map((url, i) => (
          <div
            key={url}
            aria-hidden="true"
            className={`h-slide ${i === banner ? 'on' : ''}`}
            style={{ backgroundImage: `linear-gradient(100deg, rgba(7,28,64,.95), rgba(11,42,91,.75) 45%, rgba(11,42,91,.3)), url('${url}')` }}
          />
        ))}
        <div className="container hero-inner">
          <h1>Your Dream Property. <br />Your <span>Perfect Address.</span></h1>
          <p className="hero-sub">Buy your dream home, sell your property or find the right investment – all in one place.</p>
          <div className="hero-btns">
            <Link to="/properties" className="btn btn-gold">Explore Properties <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn btn-outline">Post Your Property – FREE</Link>
          </div>
          <div className="h-dots">
            {banners.map((url, i) => (
              <button type="button" key={url} aria-label={`Banner ${i + 1}`} aria-current={i === banner} onClick={() => setBanner(i)} />
            ))}
          </div>
        </div>
      </section>
      <div className="container">
        <form className="search-bar" onSubmit={submit}>
          <label>
            <MapPin size={20} />
            <div>
              <small>Location</small>
              <select value={search.location} onChange={(e) => setSearch({ ...search, location: e.target.value })}>
                <option value="">All locations</option>
                {options}
              </select>
            </div>
          </label>
          <label>
            <HomeIcon size={20} />
            <div>
              <small>Property Type</small>
              <select value={search.type} onChange={(e) => setSearch({ ...search, type: e.target.value })}>
                {['Any', ...categories.map((c) => c.type)].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </label>
          <button className="btn btn-gold" type="submit"><Search size={18} /> Search Properties</button>
        </form>
        <div className="category-grid h-cards">
          {categories.map((c) => (
            <Link key={c.type} to={`/properties?type=${c.type}`} className={`category cat-${c.type.toLowerCase()}`}>
              <div className="category-bar">
                <div><h4>{c.title}</h4><small>{c.sub}</small></div>
                <span className="circle"><ArrowRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <section className="h-sec">
        <div className="container">
          <div className="h-head">
            <h2>Featured Listings</h2>
            <div className="h-arrows">
              <button type="button" aria-label="Previous" onClick={() => slide(-1)}><ChevronLeft /></button>
              <button type="button" aria-label="Next" onClick={() => slide(1)}><ChevronRight /></button>
            </div>
          </div>
          {loading && <p className="muted">Loading properties...</p>}
          {!loading && props.length === 0 && <p className="muted">No properties listed yet. Please check back soon.</p>}
          <div className="h-track" ref={track} onMouseEnter={hold(true)} onMouseLeave={hold(false)} onTouchStart={hold(true)} onFocus={hold(true)} onBlur={hold(false)}>
            {props.slice(0, 9).map((p) => <div className="h-item" key={p._id}><PropertyCard property={p} /></div>)}
          </div>
          <Link to="/properties" className="btn btn-navy">View All Properties</Link>
        </div>
      </section>
      <section className="h-sec h-alt center">
        <div className="container">
          <h2 className="h-title">Popular Locations</h2>
          <div className="h-cities">
            {cities.map((c) => (
              <Link key={c} to={`/properties?search=${c}`} className="btn btn-outline-navy" title={c}>
                {c}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="h-band">
        <div className="container">
          <div><h2>Have a Property to Sell or Rent?</h2><p>Easy listing with photographs, location, pricing and enquiries.</p></div>
          <Link to="/contact" className="btn btn-gold">Post Your Property – FREE</Link>
        </div>
      </section>
      <section className="h-sec h-alt">
        <div className="container h-two">
          <div>
            <h2 className="h-title">Real Estate Knowledge Centre</h2>
            <ul className="h-list">{guides.map((g) => <li key={g}><Link to="/guide">{g}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="h-title">Frequently Asked Questions</h2>
            {faqs.map(([q, a]) => <details key={q} className="h-faq"><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>
      <section className="h-sec">
        <div className="container center">
          <div>
            <h2 className="h-title">About Naam Mugavari</h2>
            <p>An online real-estate marketplace connecting buyers, sellers, owners, tenants, builders and professionals.</p>
            <Link to="/about" className="btn btn-navy" style={{ marginTop: 16 }}>Know More About Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}