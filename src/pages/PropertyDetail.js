// import React, { useEffect, useState } from 'react';
// import { Link, useParams } from 'react-router-dom';
// import { MapPin, ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
// import { api, media, inr } from '../api';
// import EnquiryForm from '../components/EnquiryForm';
// const overlayStyle = {
//   position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,.92)',
//   display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '64px 12px',
// };
// const closeStyle = {
//   position: 'absolute', top: 14, right: 14, width: 42, height: 42, borderRadius: '50%',
//   border: 'none', background: '#fff', color: '#000', cursor: 'pointer',
//   display: 'flex', alignItems: 'center', justifyContent: 'center',
// };
// const navStyle = {
//   position: 'absolute', top: '50%', transform: 'translateY(-50%)',
//   width: 46, height: 46, borderRadius: '50%',
//   border: 'none', background: '#fff', color: '#000', cursor: 'pointer',
//   display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 101,
// };
// const counterStyle = {
//   position: 'absolute', top: 24, left: '50%', transform: 'translateX(-50%)',
//   color: '#fff', fontSize: 14,
// };
// export default function PropertyDetail() {
//   const { id } = useParams();
//   const [p, setP] = useState(null);
//   const [active, setActive] = useState(0);
//   const [error, setError] = useState('');
//   const [zoom, setZoom] = useState(false);
//   const count = p ? p.images.length : 0;
//   const prev = () => setActive((i) => (i - 1 + count) % count);
//   const next = () => setActive((i) => (i + 1) % count);
//   useEffect(() => {
//     if (!zoom) return undefined;
//     const onKey = (e) => {
//       if (e.key === 'Escape') setZoom(false);
//       else if (count > 1 && e.key === 'ArrowLeft') setActive((i) => (i - 1 + count) % count);
//       else if (count > 1 && e.key === 'ArrowRight') setActive((i) => (i + 1) % count);
//     };
//     window.addEventListener('keydown', onKey);
//     document.body.style.overflow = 'hidden';
//     return () => {
//       window.removeEventListener('keydown', onKey);
//       document.body.style.overflow = '';
//     };
//   }, [zoom, count]);
//   useEffect(() => {
//     api.get(id).then((d) => { setP(d); setActive(0); }).catch((e) => setError(e.message));
//   }, [id]);
//   if (error) return <div className="container section page-top center"><p>{error}</p></div>;
//   if (!p) return <div className="container section page-top center muted">Loading...</div>;
//   return (
//     <section className="section page-top">
//       <div className="container">
//         <Link to="/properties" className="back"><ArrowLeft size={16} /> Back to properties</Link>
//         <div className="detail-grid">
//           <div>
//             <div className="gallery-main">
//               {p.images.length ? (
//                 <img
//                   src={media(p.images[active])}
//                   alt={p.title}
//                   style={{ cursor: 'zoom-in' }}
//                   onClick={() => setZoom(true)}
//                 />
//               ) : (
//                 <div className="no-img">No Image</div>
//               )}
//               {p.soldOut && <span className="sold-badge big">SOLD OUT</span>}
//             </div>
//             {p.images.length > 1 && (
//               <div className="thumbs">
//                 {p.images.map((img, i) => (
//                   <img
//                     key={img}
//                     src={media(img)}
//                     alt=""
//                     className={i === active ? 'active' : ''}
//                     onClick={() => setActive(i)}
//                   />
//                 ))}
//               </div>
//             )}
//           </div>
//           <div className="detail-info">
//             <span className="tag static">{p.propertyType}</span>
//             <h1>{p.title}</h1>
//             {p.location && <p className="muted"><MapPin size={15} /> {p.location}</p>}
//             <p className="price big">{inr(p.price)}</p>
//             {p.soldOut ? (
//               <p className="sold-note">This property has been sold.</p>
//             ) : (
//               <EnquiryForm key={p._id} property={p} />
//             )}
//           </div>
//         </div>
//         <div className="detail-desc">
//           <h3>Description</h3>
//           <p style={{ whiteSpace: 'pre-line' }}>{p.description}</p>
//         </div>
//         {p.videos.length > 0 && (
//           <div className="detail-desc">
//             <h3>Videos</h3>
//             <div className="video-grid">
//               {p.videos.map((v) => (
//                 <video key={v} src={media(v)} controls preload="metadata" />
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//       {zoom && (
//         <div style={overlayStyle} onClick={() => setZoom(false)}>
//           <button type="button" style={closeStyle} onClick={() => setZoom(false)} aria-label="Close">
//             <X size={24} />
//           </button>
//           {count > 1 && (
//             <>
//               <span style={counterStyle}>{active + 1} / {count}</span>
//               <button
//                 type="button"
//                 style={{ ...navStyle, left: 14 }}
//                 onClick={(e) => { e.stopPropagation(); prev(); }}
//                 aria-label="Previous photo"
//               >
//                 <ChevronLeft size={26} />
//               </button>
//               <button
//                 type="button"
//                 style={{ ...navStyle, right: 14 }}
//                 onClick={(e) => { e.stopPropagation(); next(); }}
//                 aria-label="Next photo"
//               >
//                 <ChevronRight size={26} />
//               </button>
//             </>
//           )}
//           <img
//             src={media(p.images[active])}
//             alt={p.title}
//             style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//       )}
//     </section>
//   );
// }

import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { api, media, inr } from '../api';
import EnquiryForm from '../components/EnquiryForm';
const overlayStyle = {
  position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,.92)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '64px 12px',
};
const closeStyle = {
  position: 'absolute', top: 14, right: 14, width: 42, height: 42, borderRadius: '50%',
  border: 'none', background: '#fff', color: '#000', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};
const navStyle = {
  position: 'absolute', top: '50%', transform: 'translateY(-50%)',
  width: 46, height: 46, borderRadius: '50%',
  border: 'none', background: '#fff', color: '#000', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 101,
};
const counterStyle = {
  position: 'absolute', top: 24, left: '50%', transform: 'translateX(-50%)',
  color: '#fff', fontSize: 14,
};
const css = `
.pd { background: var(--bg); min-height: 70vh; }
.pd .detail-grid { align-items: start; }
.pd .gallery-main { border-radius: 16px; overflow: hidden; box-shadow: var(--shadow); }
.pd .detail-info { background: var(--white); border-radius: 16px; border-top: 5px solid var(--gold); box-shadow: var(--shadow); padding: 26px; }
.pd .price.big { border-bottom: 1px solid #e2e7f0; padding-bottom: 16px; margin-bottom: 16px; }
.pd .detail-desc { background: var(--white); border-radius: 16px; box-shadow: var(--shadow); padding: 26px; margin-top: 24px; }
@media (max-width: 700px) { .pd .detail-info, .pd .detail-desc { padding: 18px; } }
`;
export default function PropertyDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [active, setActive] = useState(0);
  const [error, setError] = useState('');
  const [zoom, setZoom] = useState(false);
  const count = p ? p.images.length : 0;
  const prev = () => setActive((i) => (i - 1 + count) % count);
  const next = () => setActive((i) => (i + 1) % count);
  useEffect(() => {
    if (!zoom) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setZoom(false);
      else if (count > 1 && e.key === 'ArrowLeft') setActive((i) => (i - 1 + count) % count);
      else if (count > 1 && e.key === 'ArrowRight') setActive((i) => (i + 1) % count);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [zoom, count]);
  useEffect(() => {
    api.get(id).then((d) => { setP(d); setActive(0); }).catch((e) => setError(e.message));
  }, [id]);
  if (error) return <div className="container section page-top center"><p>{error}</p></div>;
  if (!p) return <div className="container section page-top center muted">Loading...</div>;
  return (
    <section className="section page-top pd">
      <style>{css}</style>
      <div className="container">
        <Link to="/properties" className="back"><ArrowLeft size={16} /> Back to properties</Link>
        <div className="detail-grid">
          <div>
            <div className="gallery-main">
              {p.images.length ? (
                <img
                  src={media(p.images[active])}
                  alt={p.title}
                  style={{ cursor: 'zoom-in' }}
                  onClick={() => setZoom(true)}
                />
              ) : (
                <div className="no-img">No Image</div>
              )}
              {p.soldOut && <span className="sold-badge big">SOLD OUT</span>}
            </div>
            {p.images.length > 1 && (
              <div className="thumbs">
                {p.images.map((img, i) => (
                  <img
                    key={img}
                    src={media(img)}
                    alt=""
                    className={i === active ? 'active' : ''}
                    onClick={() => setActive(i)}
                  />
                ))}
              </div>
            )}
          </div>
          <div className="detail-info">
            <span className="tag static">{p.propertyType}</span>
            <h1>{p.title}</h1>
            {p.location && <p className="muted"><MapPin size={15} /> {p.location}</p>}
            <p className="price big">{inr(p.price)}</p>
            {p.soldOut ? (
              <p className="sold-note">This property has been sold.</p>
            ) : (
              <EnquiryForm key={p._id} property={p} />
            )}
          </div>
        </div>
        <div className="detail-desc">
          <h3>Description</h3>
          <p style={{ whiteSpace: 'pre-line' }}>{p.description}</p>
        </div>
        {p.videos.length > 0 && (
          <div className="detail-desc">
            <h3>Videos</h3>
            <div className="video-grid">
              {p.videos.map((v) => (
                <video key={v} src={media(v)} controls preload="metadata" />
              ))}
            </div>
          </div>
        )}
      </div>
      {zoom && (
        <div style={overlayStyle} onClick={() => setZoom(false)}>
          <button type="button" style={closeStyle} onClick={() => setZoom(false)} aria-label="Close">
            <X size={24} />
          </button>
          {count > 1 && (
            <>
              <span style={counterStyle}>{active + 1} / {count}</span>
              <button
                type="button"
                style={{ ...navStyle, left: 14 }}
                onClick={(e) => { e.stopPropagation(); prev(); }}
                aria-label="Previous photo"
              >
                <ChevronLeft size={26} />
              </button>
              <button
                type="button"
                style={{ ...navStyle, right: 14 }}
                onClick={(e) => { e.stopPropagation(); next(); }}
                aria-label="Next photo"
              >
                <ChevronRight size={26} />
              </button>
            </>
          )}
          <img
            src={media(p.images[active])}
            alt={p.title}
            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}