// import React, { useState } from 'react';
// import { Link, NavLink } from 'react-router-dom';
// import { Phone, Menu, X, Home as HomeIcon } from 'lucide-react';
// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const close = () => setOpen(false);
//   return (
//     <header className="navbar">
//       <div className="container nav-inner" style={{ maxWidth: '100%', paddingLeft: 24, paddingRight: 24 }}>
//         <Link to="/" className="logo" onClick={close}>
//           <HomeIcon size={28} />
//           <span>NAAM <b>MUGAVARI</b></span>
//         </Link>
//         <nav className={`nav-links ${open ? 'open' : ''}`}>
//           <NavLink to="/" end onClick={close}>Home</NavLink>
//           <NavLink to="/about" onClick={close}>About Us</NavLink>
//           <NavLink to="/properties" onClick={close}>Properties</NavLink>
//           <NavLink to="/guide" onClick={close}>Buying Guide</NavLink>
//           <NavLink to="/contact" onClick={close}>Contact</NavLink>
//           <Link to="/admin/login" className="btn btn-navy nav-cta-mobile" onClick={close}>Admin Login</Link>
//           <Link to="/contact" className="btn btn-gold nav-cta-mobile" onClick={close}>
//             <Phone size={16} /> Enquire Now
//           </Link>
//         </nav>
//         <div style={{ display: 'flex', gap: 10 }}>
//           <Link to="/admin/login" className="btn btn-navy nav-cta">Admin Login</Link>
//           <Link to="/contact" className="btn btn-gold nav-cta">
//             <Phone size={16} /> Enquire Now
//           </Link>
//         </div>
//         <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">
//           {open ? <X size={26} /> : <Menu size={26} />}
//         </button>
//       </div>
//     </header>
//   );
// }

import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="navbar">
      <div className="container nav-inner" style={{ maxWidth: '100%', paddingLeft: 24, paddingRight: 24 }}>
        <Link to="/" className="logo" onClick={close}>
          <img src="/logo.png" alt="நம் முகவரி Real Estate" />
        </Link>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/about" onClick={close}>About Us</NavLink>
          <NavLink to="/properties" onClick={close}>Properties</NavLink>
          <NavLink to="/guide" onClick={close}>Buying Guide</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>
          <Link to="/admin/login" className="btn btn-navy nav-cta-mobile" onClick={close}>Admin Login</Link>
          <Link to="/contact" className="btn btn-gold nav-cta-mobile" onClick={close}>
            <Phone size={16} /> Enquire Now
          </Link>
        </nav>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/admin/login" className="btn btn-navy nav-cta">Admin Login</Link>
          <Link to="/contact" className="btn btn-gold nav-cta">
            <Phone size={16} /> Enquire Now
          </Link>
        </div>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  );
}