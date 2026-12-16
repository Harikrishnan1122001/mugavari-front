import React from 'react';
import EnquiryForm from '../components/EnquiryForm';
import { PHONE, TEL, WHATSAPP, ADDRESS, MAP } from '../contact';
import { Phone, MapPin, MessageCircle } from 'lucide-react';

const css = `
.c-wrap { background: var(--bg); padding: 48px 0; }
.c-grid { display: grid; grid-template-columns: 1fr 1.3fr; gap: 24px; align-items: stretch; }
.c-info, .c-form { border-radius: var(--radius); box-shadow: var(--shadow); padding: 32px; }
.c-info { background: var(--navy); color: var(--white); display: flex; flex-direction: column; gap: 22px; }
.c-info h2 { font-size: 24px; }
.c-row { display: flex; gap: 14px; align-items: flex-start; }
.c-row svg { flex-shrink: 0; margin-top: 3px; color: var(--gold-light); }
.c-row small { display: block; opacity: .7; }
.c-row a:hover { color: var(--gold-light); }
.c-btns { display: flex; flex-wrap: wrap; gap: 12px; margin-top: auto; }
.c-btns .btn { flex: 1 1 140px; justify-content: center; }
.c-form { background: var(--white); }
.c-form .enquiry { max-width: none; margin: 0; }
@media (max-width: 800px) { .c-grid { grid-template-columns: 1fr; } .c-wrap { padding: 28px 0; } .c-info, .c-form { padding: 22px; } }
`;

export default function Contact() {
  return (
    <>
      <style>{css}</style>
      <section className="page-hero">
        <div className="container">
          <h1>Contact <span>Us</span></h1>
          <p>Talk to our team about your dream property</p>
        </div>
      </section>
      <section className="c-wrap">
        <div className="container c-grid">
          <div className="c-info">
            <h2>Get in touch</h2>
            <div className="c-row">
              <Phone size={20} />
              <div><small>Phone</small><a href={TEL}>{PHONE}</a></div>
            </div>
            <div className="c-row">
              <MapPin size={20} />
              <div><small>Visit us</small><a href={MAP} target="_blank" rel="noreferrer">{ADDRESS}</a></div>
            </div>
            <div className="c-btns">
              <a className="btn btn-gold" href={TEL}><Phone size={16} /> Call Now</a>
              <a className="btn btn-outline" href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
            </div>
          </div>
          <div className="c-form"><EnquiryForm /></div>
        </div>
      </section>
    </>
  );
}