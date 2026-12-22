// // import React, { useState } from 'react';
// // import { Link, NavLink } from 'react-router-dom';
// // import { Phone, Menu, X } from 'lucide-react';
// // export default function Navbar() {
// //   const [open, setOpen] = useState(false);
// //   const close = () => setOpen(false);
// //   return (
// //     <header className="navbar">
// //       <div className="container nav-inner" style={{ maxWidth: '100%', paddingLeft: 24, paddingRight: 24 }}>
// //         <Link to="/" className="logo" onClick={close}>
// //           <img src="/logo.png" alt="நம் முகவரி Real Estate" />
// //         </Link>
// //         <nav className={`nav-links ${open ? 'open' : ''}`}>
// //           <NavLink to="/" end onClick={close}>Home</NavLink>
// //           <NavLink to="/about" onClick={close}>About Us</NavLink>
// //           <NavLink to="/properties" onClick={close}>Properties</NavLink>
// //           <NavLink to="/guide" onClick={close}>Buying Guide</NavLink>
// //           <NavLink to="/contact" onClick={close}>Contact</NavLink>
// //           <Link to="/admin/login" className="btn btn-navy nav-cta-mobile" onClick={close}>Admin Login</Link>
// //           <Link to="/contact" className="btn btn-gold nav-cta-mobile" onClick={close}>
// //             <Phone size={16} /> Enquire Now
// //           </Link>
// //         </nav>
// //         <div style={{ display: 'flex', gap: 10 }}>
// //           <Link to="/admin/login" className="btn btn-navy nav-cta">Admin Login</Link>
// //           <Link to="/contact" className="btn btn-gold nav-cta">
// //             <Phone size={16} /> Enquire Now
// //           </Link>
// //         </div>
// //         <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">
// //           {open ? <X size={26} /> : <Menu size={26} />}
// //         </button>
// //       </div>
// //     </header>
// //   );
// // }
import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';
const ANIMATE = 'section > h1, section > p, section > div > h1, section > div > p, section > .container > *, .pc, .card, .pd-card, .g-card, .c-card, .cn-btn, .cn-form, .au-types li, .category, footer .ft-grid > div';
const hoverCss = `
@media (prefers-reduced-motion: no-preference) {
  .btn, .pc, .card, .category, .cn-btn { transition: transform .25s, box-shadow .25s; }
  .btn:hover, .pc:hover, .card:hover, .category:hover, .cn-btn:hover { transform: translateY(-4px); }
  .pc-img > img { transition: transform .5s; }
  .pc:hover .pc-img > img { transform: scale(1.06); }
}
`;
function useAnimations(pathname) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return undefined;
    const seen = new WeakSet();
    const view = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        view.unobserve(e.target);
        e.target.animate(
          [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }],
          { duration: 600, delay: Math.min(i, 5) * 90, easing: 'ease-out', fill: 'backwards' },
        );
      });
    });
    const find = () => document.querySelectorAll(ANIMATE).forEach((el) => {
      if (!seen.has(el)) { seen.add(el); view.observe(el); }
    });
    find();
    const changes = new MutationObserver(find);
    changes.observe(document.body, { childList: true, subtree: true });
    return () => { view.disconnect(); changes.disconnect(); };
  }, [pathname]);
}
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useAnimations(pathname);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const close = () => {
    setOpen(false);
    window.scrollTo(0, 0);
  };
  return (
    <header className="navbar">
      <style>{hoverCss}</style>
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
          <Link to="/admin/login" className="btn btn-navy nav-cta" onClick={close}>Admin Login</Link>
          <Link to="/contact" className="btn btn-gold nav-cta" onClick={close}>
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