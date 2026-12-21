// import React from 'react';
// import { Link } from 'react-router-dom';
// import { PHONE, TEL, WHATSAPP, ADDRESS, MAP } from '../contact';
// import { Phone, MessageCircle, MapPin } from 'lucide-react';
// export default function Footer() {
//   return (
//     <footer className="footer">
//       <div className="container footer-grid">
//         <div>
//           <h3 className="footer-logo">NAAM <span>MUGAVARI</span></h3>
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
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="footer-logo"><img src="/logo.png" alt="நம் முகவரி Real Estate" /></Link>
          <p>Your destination for buying, selling and renting properties.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/guide">Buying Guide</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p><Phone size={14} /> <a href={TEL}>{PHONE}</a></p>
          <p><MessageCircle size={14} /> <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a></p>
          <p><MapPin size={14} style={{ flexShrink: 0 }} /> <a href={MAP} target="_blank" rel="noreferrer">{ADDRESS}</a></p>
        </div>
      </div>
      <div className="container">
        <iframe
          className="footer-map"
          title="Naam Mugavari location map"
          src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} Naam Mugavari. All rights reserved. · <Link to="/admin/login">Admin</Link>
      </div>
    </footer>
  );
}