// import React from 'react';
// import EnquiryForm from '../components/EnquiryForm';
// import { PHONE, TEL, WHATSAPP, ADDRESS, MAP } from '../contact';
// import { Phone, MapPin, MessageCircle } from 'lucide-react';
// const css = `
// .c-hero { background: linear-gradient(rgba(7,28,64,.82), rgba(11,42,91,.72)), url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80') center/cover; color: var(--white); text-align: center; padding: 48px 16px 92px; }
// .c-hero h1 { font-size: clamp(30px, 4.5vw, 48px); }
// .c-hero h1 span { color: var(--gold-light); }
// .c-wrap { background: var(--bg); padding-bottom: 56px; }
// .c-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: -52px; position: relative; }
// .c-card { background: var(--white); border-radius: 16px; border-bottom: 5px solid var(--gold); box-shadow: var(--shadow); padding: 26px 20px; text-align: center; color: var(--navy); transition: transform .2s; }
// .c-card:hover { transform: translateY(-4px); }
// .c-card i { display: grid; place-items: center; width: 58px; height: 58px; margin: 0 auto 12px; border-radius: 50%; background: var(--navy); color: var(--gold-light); }
// .c-card b { display: block; font-size: 18px; margin-bottom: 4px; }
// .c-card span { font-size: 14px; }
// .c-split { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 36px; }
// .c-split > img { width: 100%; height: 100%; min-height: 320px; object-fit: cover; border-radius: 16px; box-shadow: var(--shadow); }
// .c-form { background: var(--white); border-radius: 16px; border-top: 5px solid var(--navy); box-shadow: var(--shadow); padding: 32px; }
// .c-form .enquiry { max-width: none; margin: 0; }
// .c-form h3 { text-align: center; margin-bottom: 14px; }
// @media (max-width: 800px) { .c-cards, .c-split { grid-template-columns: 1fr; gap: 14px; } .c-split > img { height: 220px; min-height: 0; } .c-form { padding: 20px; } }
// `;
// export default function Contact() {
//   return (
//     <>
//       <style>{css}</style>
//       <section className="c-hero">
//         <h1>Contact <span>Us</span></h1>
//         <p>Talk to our team about your dream property</p>
//       </section>
//       <section className="c-wrap">
//         <div className="container">
//           <div className="c-cards">
//             <a className="c-card" href={TEL}>
//               <i><Phone size={24} /></i><b>Call us</b><span>{PHONE}</span>
//             </a>
//             <a className="c-card" href={WHATSAPP} target="_blank" rel="noreferrer">
//               <i><MessageCircle size={24} /></i><b>WhatsApp</b><span>Send us a message</span>
//             </a>
//             <a className="c-card" href={MAP} target="_blank" rel="noreferrer">
//               <i><MapPin size={24} /></i><b>Visit us</b><span>{ADDRESS}</span>
//             </a>
//           </div>
//           <div className="c-split">
//             <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=75" alt="Modern family home" />
//             <div className="c-form">
//               <EnquiryForm />
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
import React from 'react';
import EnquiryForm from '../components/EnquiryForm';
import { PHONE, TEL, WHATSAPP, ADDRESS, MAP } from '../contact';
import { Phone, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
const css = `
.cn { background: var(--bg); padding: 48px 0 64px; }
.cn-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 40px; align-items: start; }
.cn h1 { color: var(--navy); font-size: clamp(28px, 3.4vw, 40px); line-height: 1.2; margin-bottom: 10px; }
.cn-intro { line-height: 1.7; margin-bottom: 24px; }
.cn-btn { display: flex; align-items: center; gap: 16px; padding: 18px 20px; margin-bottom: 14px; border-radius: 60px; background: var(--white); box-shadow: var(--shadow); color: var(--navy); }
.cn-btn:hover { outline: 2px solid var(--gold); }
.cn-btn i { display: grid; place-items: center; flex-shrink: 0; width: 50px; height: 50px; border-radius: 50%; color: #fff; background: var(--navy); }
.cn-btn.call i { background: var(--gold); }
.cn-btn.chat i { background: #1f9d55; }
.cn-btn div { flex: 1; min-width: 0; }
.cn-btn b { display: block; font-size: 17px; }
.cn-btn span { font-size: 14px; line-height: 1.5; }
.cn-btn > svg { flex-shrink: 0; color: var(--gold); }
.cn-form { background: var(--white); border-radius: 24px; box-shadow: var(--shadow); overflow: hidden; }
.cn-form > img { display: block; width: 100%; height: 170px; object-fit: cover; }
.cn-form > div { padding: 26px; }
.cn-form .enquiry { max-width: none; margin: 0; }
.cn-form h3 { color: var(--navy); margin-bottom: 14px; }
@media (max-width: 850px) { .cn { padding: 28px 0 40px; } .cn-grid { grid-template-columns: minmax(0, 1fr); gap: 20px; } .cn-btn { padding: 12px 14px; } .cn-form > div { padding: 18px; } }
`;
export default function Contact() {
  return (
    <section className="cn">
      <style>{css}</style>
      <div className="container cn-grid">
        <div>
          <h1>Let’s talk about your new home</h1>
          <p className="cn-intro">Talk to our team about your dream property. Choose how you want to reach us.</p>
          <a className="cn-btn call" href={TEL}>
            <i><Phone size={22} /></i><div><b>Call us</b><span>{PHONE}</span></div><ArrowRight size={20} />
          </a>
          <a className="cn-btn chat" href={WHATSAPP} target="_blank" rel="noreferrer">
            <i><MessageCircle size={22} /></i><div><b>WhatsApp</b><span>Send us a message</span></div><ArrowRight size={20} />
          </a>
          <a className="cn-btn" href={MAP} target="_blank" rel="noreferrer">
            <i><MapPin size={22} /></i><div><b>Visit us</b><span>{ADDRESS}</span></div><ArrowRight size={20} />
          </a>
        </div>
        <div className="cn-form">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=75" alt="Modern family home" />
          <div>
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}