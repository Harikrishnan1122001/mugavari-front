import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="footer-logo">YOUR <span>REALTY</span></h3>
          <p>Plots, villas and homes across Tamil Nadu - for a better tomorrow.</p>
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
          <p><Phone size={14} /> +91 98765 43210</p>
          <p><Mail size={14} /> info@yourrealty.com</p>
          <p><MapPin size={14} /> Chennai, Tamil Nadu</p>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} Your Realty. All rights reserved. · <Link to="/admin/login">Admin</Link>
      </div>
    </footer>
  );
}