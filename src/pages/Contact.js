// import React from 'react';
// import EnquiryForm from '../components/EnquiryForm';
// import { PHONE, TEL, WHATSAPP, ADDRESS, MAP } from '../contact';
// import { Phone, MapPin, MessageCircle } from 'lucide-react';
// const css = `
// .c-wrap { background: var(--bg); padding: 48px 0; }
// .c-grid { display: grid; grid-template-columns: 1fr 1.3fr; gap: 24px; align-items: stretch; }
// .c-info, .c-form { border-radius: var(--radius); box-shadow: var(--shadow); padding: 32px; }
// .c-info { background: var(--navy); color: var(--white); display: flex; flex-direction: column; gap: 22px; }
// .c-info h2 { font-size: 24px; }
// .c-row { display: flex; gap: 14px; align-items: flex-start; }
// .c-row svg { flex-shrink: 0; margin-top: 3px; color: var(--gold-light); }
// .c-row small { display: block; opacity: .7; }
// .c-row a:hover { color: var(--gold-light); }a
// .c-btns { display: flex; flex-wrap: wrap; gap: 12px; margin-top: auto; }
// .c-btns .btn { flex: 1 1 140px; justify-content: center; }
// .c-form { background: var(--white); }
// .c-form .enquiry { max-width: none; margin: 0; }
// @media (max-width: 800px) { .c-grid { grid-template-columns: 1fr; } .c-wrap { padding: 28px 0; } .c-info, .c-form { padding: 22px; } }
// `;
// export default function Contact() {
//   return (
//     <>
//       <style>{css}</style>
//       <section className="page-hero">
//         <div className="container">
//           <h1>Contact <span>Us</span></h1>
//           <p>Talk to our team about your dream property</p>
//         </div>
//       </section>
//       <section className="c-wrap">
//         <div className="container c-grid">
//           <div className="c-info">
//             <h2>Get in touch</h2>
//             <div className="c-row">
//               <Phone size={20} />
//               <div><small>Phone</small><a href={TEL}>{PHONE}</a></div>
//             </div>
//             <div className="c-row">
//               <MapPin size={20} />
//               <div><small>Visit us</small><a href={MAP} target="_blank" rel="noreferrer">{ADDRESS}</a></div>
//             </div>
//             <div className="c-btns">
//               <a className="btn btn-gold" href={TEL}><Phone size={16} /> Call Now</a>
//               <a className="btn btn-outline" href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
//             </div>
//           </div>
//           <div className="c-form"><EnquiryForm /></div>
//         </div>
//       </section>
//     </>
//   );
// }

import React from 'react';
import EnquiryForm from '../components/EnquiryForm';
import { PHONE, TEL, WHATSAPP, ADDRESS, MAP } from '../contact';
import { Phone, MapPin, MessageCircle } from 'lucide-react';

const css = `
.c-hero { background: linear-gradient(rgba(7,28,64,.82), rgba(11,42,91,.72)), url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80') center/cover; color: var(--white); text-align: center; padding: 48px 16px 92px; }
.c-hero h1 { font-size: clamp(30px, 4.5vw, 48px); }
.c-hero h1 span { color: var(--gold-light); }
.c-wrap { background: var(--bg); padding-bottom: 56px; }
.c-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: -52px; position: relative; }
.c-card { background: var(--white); border-radius: 16px; border-bottom: 5px solid var(--gold); box-shadow: var(--shadow); padding: 26px 20px; text-align: center; color: var(--navy); transition: transform .2s; }
.c-card:hover { transform: translateY(-4px); }
.c-card i { display: grid; place-items: center; width: 58px; height: 58px; margin: 0 auto 12px; border-radius: 50%; background: var(--navy); color: var(--gold-light); }
.c-card b { display: block; font-size: 18px; margin-bottom: 4px; }
.c-card span { font-size: 14px; }
.c-split { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 36px; }
.c-split > img { width: 100%; height: 100%; min-height: 320px; object-fit: cover; border-radius: 16px; box-shadow: var(--shadow); }
.c-form { background: var(--white); border-radius: 16px; border-top: 5px solid var(--navy); box-shadow: var(--shadow); padding: 32px; }
.c-form .enquiry { max-width: none; margin: 0; }
.c-form h3 { text-align: center; margin-bottom: 14px; }
@media (max-width: 800px) { .c-cards, .c-split { grid-template-columns: 1fr; gap: 14px; } .c-split > img { height: 220px; min-height: 0; } .c-form { padding: 20px; } }
`;

export default function Contact() {
  return (
    <>
      <style>{css}</style>
      <section className="c-hero">
        <h1>Contact <span>Us</span></h1>
        <p>Talk to our team about your dream property</p>
      </section>
      <section className="c-wrap">
        <div className="container">
          <div className="c-cards">
            <a className="c-card" href={TEL}>
              <i><Phone size={24} /></i><b>Call us</b><span>{PHONE}</span>
            </a>
            <a className="c-card" href={WHATSAPP} target="_blank" rel="noreferrer">
              <i><MessageCircle size={24} /></i><b>WhatsApp</b><span>Send us a message</span>
            </a>
            <a className="c-card" href={MAP} target="_blank" rel="noreferrer">
              <i><MapPin size={24} /></i><b>Visit us</b><span>{ADDRESS}</span>
            </a>
          </div>
          <div className="c-split">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=75" alt="Modern family home" />
            <div className="c-form">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}