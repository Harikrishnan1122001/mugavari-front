// // import React from 'react';
// // import { Link } from 'react-router-dom';
// // import { MapPin } from 'lucide-react';
// // import { media, inr } from '../api';
// // export default function PropertyCard({ property }) {
// //   const cover = property.images?.[0];
// //   return (
// //     <Link to={`/properties/${property._id}`} className={`card ${property.soldOut ? 'is-sold' : ''}`}>
// //       <div className="card-img">
// //         {cover ? <img src={media(cover)} alt={property.title} loading="lazy" /> : <div className="no-img">No Image</div>}
// //         <span className="tag">{property.propertyType}</span>
// //         {property.soldOut && <span className="sold-badge">SOLD OUT</span>}
// //       </div>
// //       <div className="card-body">
// //         <h3>{property.title}</h3>
// //         {property.location && (
// //           <p className="muted"><MapPin size={14} /> {property.location}</p>
// //         )}
// //         <p className="price">{inr(property.price)}</p>
// //       </div>
// //     </Link>
// //   );
// // }
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { MapPin, ArrowRight } from 'lucide-react';
// import { media, inr } from '../api';
// const css = `
// .pc { display: flex; flex-direction: column; height: 100%; background: var(--white); border-radius: 16px; overflow: hidden; box-shadow: var(--shadow); color: var(--text); text-decoration: none; }
// .pc:hover { outline: 2px solid var(--gold); }
// .pc-img { position: relative; aspect-ratio: 4 / 3; background: var(--bg); }
// .pc-img > img { width: 100%; height: 100%; object-fit: cover; display: block; }
// .pc-none { display: grid; place-items: center; height: 100%; }
// .pc-type { position: absolute; top: 12px; left: 12px; padding: 5px 12px; border-radius: 20px; background: var(--white); color: var(--navy); font-size: 12px; font-weight: 600; }
// .pc-price { position: absolute; left: 12px; bottom: 12px; padding: 7px 14px; border-radius: 8px; background: var(--navy); color: var(--gold-light); font-size: 18px; font-weight: 700; }
// .pc-sold { position: absolute; top: 12px; right: 12px; padding: 5px 12px; border-radius: 20px; background: #c62828; color: #fff; font-size: 12px; font-weight: 700; }
// .pc.sold .pc-img > img { filter: grayscale(1); }
// .pc-body { display: flex; flex-direction: column; flex: 1; padding: 16px; }
// .pc-body h3 { color: var(--navy); font-size: 17px; line-height: 1.4; margin: 0 0 6px; }
// .pc-place { display: flex; align-items: center; gap: 5px; font-size: 14px; margin: 0; }
// .pc-more { display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 14px; color: var(--navy); font-size: 14px; font-weight: 600; }
// .pc-more svg { color: var(--gold); }
// `;
// if (!document.getElementById('pc-css')) {
//   const style = document.createElement('style');
//   style.id = 'pc-css';
//   style.textContent = css;
//   document.head.appendChild(style);
// }
// export default function PropertyCard({ property }) {
//   const cover = property.images?.[0];
//   return (
//     <Link to={`/properties/${property._id}`} className={`pc ${property.soldOut ? 'sold' : ''}`} onClick={() => window.scrollTo(0, 0)}>
//       <div className="pc-img">
//         {cover ? <img src={media(cover)} alt={property.title} loading="lazy" /> : <div className="pc-none">No Image</div>}
//         <span className="pc-type">{property.propertyType}</span>
//         <span className="pc-price">{inr(property.price)}</span>
//         {property.soldOut && <span className="pc-sold">SOLD OUT</span>}
//       </div>
//       <div className="pc-body">
//         <h3>{property.title}</h3>
//         {property.location && (
//           <p className="pc-place muted"><MapPin size={14} /> {property.location}</p>
//         )}
//         <span className="pc-more">View details <ArrowRight size={18} /></span>
//       </div>
//     </Link>
//   );
// }
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { media, inr } from '../api';
const css = `
.pc { display: flex; flex-direction: column; height: 100%; background: var(--white); border-radius: 16px; overflow: hidden; box-shadow: var(--shadow); color: var(--text); text-decoration: none; }
.pc:hover { outline: 2px solid var(--gold); }
.pc-img { position: relative; flex-shrink: 0; aspect-ratio: 4 / 3; overflow: hidden; background: var(--bg); }
.pc-img > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; display: block; }
.pc-none { position: absolute; inset: 0; display: grid; place-items: center; }
.pc-type { position: absolute; top: 12px; left: 12px; padding: 5px 12px; border-radius: 20px; background: var(--white); color: var(--navy); font-size: 12px; font-weight: 600; }
.pc-price { position: absolute; left: 12px; bottom: 12px; padding: 7px 14px; border-radius: 8px; background: var(--navy); color: var(--gold-light); font-size: 18px; font-weight: 700; }
.pc-sold { position: absolute; top: 12px; right: 12px; padding: 5px 12px; border-radius: 20px; background: #c62828; color: #fff; font-size: 12px; font-weight: 700; }
.pc.sold .pc-img > img { filter: grayscale(1); }
.pc-body { display: flex; flex-direction: column; flex: 1; padding: 16px; }
.pc-body h3 { color: var(--navy); font-size: 17px; line-height: 1.4; margin: 0 0 6px; }
.pc-place { display: flex; align-items: center; gap: 5px; font-size: 14px; margin: 0; }
.pc-more { display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 14px; color: var(--navy); font-size: 14px; font-weight: 600; }
.pc-more svg { color: var(--gold); }
`;
if (!document.getElementById('pc-css')) {
  const style = document.createElement('style');
  style.id = 'pc-css';
  style.textContent = css;
  document.head.appendChild(style);
}
export default function PropertyCard({ property }) {
  const cover = property.images?.[0];
  return (
    <Link to={`/properties/${property._id}`} className={`pc ${property.soldOut ? 'sold' : ''}`} onClick={() => window.scrollTo(0, 0)}>
      <div className="pc-img">
        {cover ? <img src={media(cover)} alt={property.title} loading="lazy" /> : <div className="pc-none">No Image</div>}
        <span className="pc-type">{property.propertyType}</span>
        <span className="pc-price">{inr(property.price)}</span>
        {property.soldOut && <span className="pc-sold">SOLD OUT</span>}
      </div>
      <div className="pc-body">
        <h3>{property.title}</h3>
        {property.location && (
          <p className="pc-place muted"><MapPin size={14} /> {property.location}</p>
        )}
        <span className="pc-more">View details <ArrowRight size={18} /></span>
      </div>
    </Link>
  );
}