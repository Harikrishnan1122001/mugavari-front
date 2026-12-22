// import React from 'react';
// import { Link } from 'react-router-dom';
// import { PHONE, TEL, WHATSAPP, ADDRESS, MAP } from '../contact';
// import { Phone, MessageCircle, MapPin } from 'lucide-react';
// export default function Footer() {
//   return (
//     <footer className="footer">
//       <div className="container footer-grid">
//         <div>
//           <Link to="/" className="footer-logo"><img src="/logo.png" alt="நம் முகவரி Real Estate" /></Link>
//           <p>Your destination for buying, selling and renting properties.</p>
//         </div>
//         <div>
//           <h4>Quick Links</h4>
//           <Link to="/">Home</Link>
//           <Link to="/properties">Properties</Link>
//           <Link to="/guide">Buying Guide</Link>
//           <Link to="/about">About Us</Link>
//           <Link to="/contact">Contact</Link>
//         </div>
//         <div>
//           <h4>Contact</h4>
//           <p><Phone size={14} /> <a href={TEL}>{PHONE}</a></p>
//           <p><MessageCircle size={14} /> <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a></p>
//           <p><MapPin size={14} style={{ flexShrink: 0 }} /> <a href={MAP} target="_blank" rel="noreferrer">{ADDRESS}</a></p>
//         </div>
//       </div>
//       <div className="container">
//         <iframe
//           className="footer-map"
//           title="Naam Mugavari location map"
//           src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
//           loading="lazy"
//           referrerPolicy="no-referrer-when-downgrade"
//           allowFullScreen
//         />
//       </div>
//       <div className="footer-bottom">
//         © {new Date().getFullYear()} Naam Mugavari. All rights reserved. · <Link to="/admin/login">Admin</Link>
//       </div>
//     </footer>
//   );
// }
import React from 'react';
import { Link } from 'react-router-dom';
import { PHONE, TEL, WHATSAPP, ADDRESS, MAP } from '../contact';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
const css = `
.footer.ft { background: var(--navy); color: var(--white); border-top: 4px solid var(--gold); padding: 44px 0 0; }
.ft .ft-grid { display: grid; grid-template-columns: 1.2fr .7fr 1.1fr 1.3fr; gap: 32px; align-items: start; }
.ft .ft-grid > div { min-width: 0; }
.ft .ft-logo { display: inline-block; background: #fff; padding: 8px 12px; border-radius: 10px; margin-bottom: 14px; }
.ft .ft-logo img { display: block; height: 56px; width: auto; max-width: 100%; margin: 0; }
.ft h4 { color: var(--gold-light); font-size: 16px; margin: 0 0 14px; }
.ft p { font-size: 14px; line-height: 1.7; margin: 0; }
.ft a { color: var(--white); }
.ft a:hover { color: var(--gold-light); }
.ft .ft-links a { display: block; font-size: 14px; margin-bottom: 8px; }
.ft .ft-row { display: flex; gap: 10px; align-items: flex-start; margin-bottom: 12px; }
.ft .ft-row svg { color: var(--gold-light); flex-shrink: 0; margin-top: 5px; }
.ft .ft-map { display: block; width: 100%; height: 170px; border: 0; border-radius: 12px; margin: 0; }
.ft .ft-bottom { border-top: 1px solid rgba(255,255,255,.18); margin-top: 32px; padding: 16px; text-align: center; font-size: 13px; }
@media (max-width: 900px) { .ft .ft-grid { grid-template-columns: 1fr 1fr; gap: 28px; } }
@media (max-width: 560px) { .ft .ft-grid { grid-template-columns: 1fr; } }
`;
export default function Footer() {
  return (
    <footer className="footer ft">
      <style>{css}</style>
      <div className="container ft-grid">
        <div>
          <Link to="/" className="ft-logo"><img src="/logo.png" alt="நம் முகவரி Real Estate" /></Link>
          <p>Your destination for buying, selling and renting properties.</p>
        </div>
        <div className="ft-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/guide">Buying Guide</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p className="ft-row"><Phone size={15} /> <a href={TEL}>{PHONE}</a></p>
          <p className="ft-row"><MessageCircle size={15} /> <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a></p>
          <p className="ft-row"><MapPin size={15} /> <a href={MAP} target="_blank" rel="noreferrer">{ADDRESS}</a></p>
        </div>
        <div>
          <h4>Find us</h4>
          <iframe
            className="ft-map"
            title="Naam Mugavari location map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
      <div className="ft-bottom">
        © {new Date().getFullYear()} Naam Mugavari. All rights reserved. · <Link to="/admin/login">Admin</Link>
      </div>
    </footer>
  );
}