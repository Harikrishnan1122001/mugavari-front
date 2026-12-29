// // // import React from 'react';
// // // import { Link } from 'react-router-dom';
// // // import { PHONE, TEL, WHATSAPP } from '../contact';
// // // import { Phone, MessageCircle, Check, Trees, Home, Building2, Store, Sprout, KeyRound, HardHat, Search, Image, MapPin, Users, FilePlus, BookOpen } from 'lucide-react';
// // // const css = `
// // // .au { text-align: center; }
// // // .au h2 { color: var(--navy); font-size: 28px; margin-bottom: 8px; }
// // // .au-hero { display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: var(--white); text-align: left; }
// // // .au-copy { padding: 48px 40px; justify-self: end; max-width: 600px; }
// // // .au-copy h1 { font-size: clamp(28px, 3.6vw, 42px); line-height: 1.15; }
// // // .au-copy h1 span { display: block; }
// // // .au-copy h1 span:last-child { color: var(--gold-light); }
// // // .au-copy p { margin: 14px 0 22px; line-height: 1.7; }
// // // .au-btns { display: flex; flex-wrap: wrap; gap: 12px; }
// // // .au-photo { min-height: 300px; border-radius: 120px 0 0 0; background: url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80') center/cover; }
// // // .au-sec { padding: 56px 0; }
// // // .au-alt { background: var(--bg); }
// // // .au-row { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-top: 26px; }
// // // .au-pills li { border: 2px solid var(--gold); border-radius: 40px; padding: 10px 22px; font-weight: 600; color: var(--navy); }
// // // .au-two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; text-align: left; }
// // // .au-box { background: var(--white); border-radius: 20px; padding: 34px; box-shadow: var(--shadow); }
// // // .au-box.dark { background: var(--navy); color: var(--white); display: flex; flex-direction: column; justify-content: center; }
// // // .au-box.dark h2 { color: var(--gold-light); }
// // // .au-box.dark p { font-size: 21px; line-height: 1.6; }
// // // .au-box ul { list-style: none; margin-top: 16px; }
// // // .au-box li { display: flex; gap: 10px; align-items: center; padding: 9px 0; border-bottom: 1px solid #e2e7f0; }
// // // .au-box svg { color: var(--gold); flex-shrink: 0; }
// // // .au-types li { flex: 0 1 240px; background: var(--white); border-radius: 20px; box-shadow: var(--shadow); padding: 26px 18px; font-weight: 600; color: var(--navy); }
// // // .au i { display: grid; place-items: center; width: 60px; height: 60px; margin: 0 auto 14px; border-radius: 50%; background: var(--navy); color: var(--gold-light); }
// // // .au-why li { flex: 0 1 320px; background: var(--white); border-bottom: 4px solid var(--gold); border-radius: 12px; padding: 24px 18px; font-weight: 600; color: var(--navy); }
// // // .au-note { max-width: 820px; margin: 0 auto; border: 2px dashed var(--gold); border-radius: 20px; padding: 32px; }
// // // .au-note p { margin: 8px 0 20px; }
// // // @media (max-width: 900px) {
// // //   .au-hero, .au-two { grid-template-columns: 1fr; }
// // //   .au-copy { padding: 32px 16px; justify-self: start; }
// // //   .au-photo { min-height: 200px; border-radius: 70px 0 0 0; }
// // //   .au-sec { padding: 40px 0; }
// // //   .au-types li { flex-basis: 140px; }
// // // }
// // // `;
// // // const users = ['Property buyers and sellers', 'Homeowners and tenants', 'Real-estate agents', 'Builders and developers', 'Property investors'];
// // // const mission = ['Make property discovery easy', 'Connect buyers with sellers and owners', 'Offer diverse property categories',
// // //   'Help users explore across locations', 'Support builders and professionals', 'Encourage transparent listings', 'Create a user-friendly marketplace'];
// // // const types = [
// // //   [Trees, 'Residential plots and land'], [Home, 'Independent houses and villas'], [Building2, 'Apartments and flats'],
// // //   [Store, 'Commercial properties'], [Sprout, 'Agricultural land'], [KeyRound, 'Rental homes and commercial spaces'],
// // //   [HardHat, 'New residential projects'],
// // // ];
// // // const reasons = [
// // //   [Search, 'Search by type and location'], [Image, 'Explore photographs and details'], [MapPin, 'Discover listings across locations'],
// // //   [Users, 'Connect with owners and advertisers'], [FilePlus, 'Submit property listings'], [BookOpen, 'Access property guides'],
// // // ];
// // // export default function About() {
// // //   return (
// // //     <div className="au">
// // //       <style>{css}</style>
// // //       <section className="au-hero">
// // //         <div className="au-copy">
// // //           <h1><span>Find the Place</span><span>You Call Home.</span></h1>
// // //           <p>Naam Mugavari means &ldquo;our address&rdquo;. From your first plot to your family home, we help you choose with confidence.</p>
// // //           <div className="au-btns">
// // //             <a href={TEL} className="btn btn-gold"><Phone size={16} /> {PHONE}</a>
// // //             <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-outline"><MessageCircle size={16} /> WhatsApp us</a>
// // //           </div>
// // //         </div>
// // //         <div className="au-photo" role="img" aria-label="Modern villa" />
// // //       </section>
// // //       <section className="au-sec">
// // //         <div className="container">
// // //           <h2>Who We Are</h2>
// // //           <p>A digital real-estate platform where users explore listings, compare options and connect with interested parties.</p>
// // //           <ul className="au-row au-pills">{users.map((t) => <li key={t}>{t}</li>)}</ul>
// // //         </div>
// // //       </section>
// // //       <section className="au-sec au-alt">
// // //         <div className="container au-two">
// // //           <div className="au-box dark">
// // //             <h2>Our Vision</h2>
// // //             <p>To become a trusted destination for property discovery across India, where finding the right property is simple, transparent and accessible.</p>
// // //           </div>
// // //           <div className="au-box">
// // //             <h2>Our Mission</h2>
// // //             <p>Making every property search simpler and smarter.</p>
// // //             <ul>{mission.map((t) => <li key={t}><Check size={18} />{t}</li>)}</ul>
// // //           </div>
// // //         </div>
// // //       </section>
// // //       <section className="au-sec">
// // //         <div className="container">
// // //           <h2>What You Can Discover</h2>
// // //           <p>Property choices for different needs.</p>
// // //           <ul className="au-row au-types">{types.map(([Icon, t]) => <li key={t}><i><Icon size={26} /></i>{t}</li>)}</ul>
// // //         </div>
// // //       </section>
// // //       <section className="au-sec au-alt">
// // //         <div className="container">
// // //           <h2>Why Choose Us</h2>
// // //           <p>A convenient way to explore real estate.</p>
// // //           <ul className="au-row au-why">{reasons.map(([Icon, t]) => <li key={t}><i><Icon size={24} /></i>{t}</li>)}</ul>
// // //         </div>
// // //       </section>
// // //       <section className="au-sec">
// // //         <div className="container">
// // //           <div className="au-note">
// // //             <h2>Our Commitment</h2>
// // //             <p>We encourage clear and accurate advertisements. Listing information and verification status should be presented honestly. Please review property documents independently and seek professional advice before any transaction.</p>
// // //             <Link to="/contact" className="btn btn-gold">Contact Us</Link>
// // //           </div>
// // //         </div>
// // //       </section>
// // //     </div>
// // //   );
// // // }
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Check, Trees, Home, Building2, Store, Sprout, KeyRound, HardHat, Search, Image, MapPin, Users, FilePlus, BookOpen } from 'lucide-react';
// const css = `
// .au h1, .au h2 { line-height: 1.15; }
// .au h2 { color: var(--navy); font-size: clamp(22px, 2.2vw, 26px); margin-bottom: 10px; }
// .au ul { list-style: none; padding: 0; margin: 0; }
// .au-hero { display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; min-height: 240px; padding: 36px 16px; color: var(--white);
//   background: linear-gradient(rgba(11,42,91,.85), rgba(11,42,91,.75)), url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80') center/cover; }
// .au .au-hero h1 { font-size: clamp(28px, 3.2vw, 38px); color: var(--white); }
// .au-hero h1 span { color: var(--gold-light); }
// .au-hero p { margin-top: 8px; font-size: 16px; }
// .au-sec { padding: 72px 0; }
// .au-alt { background: var(--bg); }
// .au-split { display: grid; grid-template-columns: 1fr 1.4fr; gap: 56px; align-items: start; }
// .au-users li { font-size: 17px; color: var(--navy); padding: 14px 0; border-bottom: 1px solid var(--gold); }
// .au-vision { background: var(--navy); color: var(--white); padding: 64px 0; }
// .au-vision h2 { color: var(--gold-light); font-size: 18px; }
// .au-vision p { font-size: clamp(17px, 1.6vw, 20px); line-height: 1.6; max-width: 900px; }
// .au .au-mission { display: grid; grid-template-columns: 1fr 1fr; column-gap: 28px; }
// .au-mission li { display: flex; gap: 12px; align-items: center; padding: 16px 0; border-bottom: 1px solid #dfe4ee; }
// .au svg { flex-shrink: 0; }
// .au-mission svg { color: var(--gold); }
// .au .au-types { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 28px; }
// .au-types li { display: flex; flex-direction: column; justify-content: space-between; gap: 36px; min-height: 160px; padding: 22px; background: var(--white); border-radius: 6px; box-shadow: var(--shadow); font-weight: 600; color: var(--navy); }
// .au-types svg { color: var(--gold); }
// .au-types li:first-child { grid-column: span 2; background: var(--navy); color: var(--white); font-size: 17px; }
// .au-why li { display: flex; gap: 16px; align-items: center; padding: 18px 0; border-bottom: 1px solid #dfe4ee; font-weight: 600; color: var(--navy); }
// .au-why i { display: grid; place-items: center; width: 48px; height: 48px; flex-shrink: 0; border-radius: 6px; background: var(--navy); color: var(--gold-light); }
// .au-note { display: grid; grid-template-columns: 1fr auto; gap: 32px; align-items: center; border-left: 6px solid var(--gold); background: var(--bg); padding: 36px; }
// .au-note p { line-height: 1.7; max-width: 720px; }
// @media (max-width: 900px) {
//   .au-sec { padding: 48px 0; }
//   .au-split, .au-note { grid-template-columns: 1fr; gap: 24px; }
//   .au .au-mission { grid-template-columns: 1fr; }
//   .au .au-types { grid-template-columns: 1fr 1fr; }
//   .au-types li { padding: 16px; }
// }
// `;
// const users = ['Property buyers and sellers', 'Homeowners and tenants', 'Real-estate agents', 'Builders and developers', 'Property investors'];
// const mission = ['Make property discovery easy', 'Connect buyers with sellers and owners', 'Offer diverse property categories',
//   'Help users explore across locations', 'Support builders and professionals', 'Encourage transparent listings', 'Create a user-friendly marketplace'];
// const types = [
//   [Trees, 'Residential plots and land'], [Home, 'Independent houses and villas'], [Building2, 'Apartments and flats'],
//   [Store, 'Commercial properties'], [Sprout, 'Agricultural land'], [KeyRound, 'Rental homes and commercial spaces'],
//   [HardHat, 'New residential projects'],
// ];
// const reasons = [
//   [Search, 'Search by type and location'], [Image, 'Explore photographs and details'], [MapPin, 'Discover listings across locations'],
//   [Users, 'Connect with owners and advertisers'], [FilePlus, 'Submit property listings'], [BookOpen, 'Access property guides'],
// ];
// export default function About() {
//   return (
//     <div className="au">
//       <style>{css}</style>
//       <section className="au-hero">
//         <h1>About <span>Us</span></h1>
//         <p>Naam Mugavari means &ldquo;our address&rdquo;. Let us help you find yours.</p>
//       </section>
//       <section className="au-sec">
//         <div className="container au-split">
//           <div>
//             <h2>Who We Are</h2>
//             <p>A digital real-estate platform where users explore listings, compare options and connect with interested parties.</p>
//           </div>
//           <ul className="au-users">{users.map((t) => <li key={t}>{t}</li>)}</ul>
//         </div>
//       </section>
//       <section className="au-vision">
//         <div className="container">
//           <h2>Our Vision</h2>
//           <p>To become a trusted destination for property discovery across India, where finding the right property is simple, transparent and accessible.</p>
//         </div>
//       </section>
//       <section className="au-sec">
//         <div className="container au-split">
//           <div>
//             <h2>Our Mission</h2>
//             <p>Making every property search simpler and smarter.</p>
//           </div>
//           <ul className="au-mission">{mission.map((t) => <li key={t}><Check size={18} />{t}</li>)}</ul>
//         </div>
//       </section>
//       <section className="au-sec au-alt">
//         <div className="container">
//           <h2>What You Can Discover</h2>
//           <p>Property choices for different needs.</p>
//           <ul className="au-types">{types.map(([Icon, t]) => <li key={t}><Icon size={30} />{t}</li>)}</ul>
//         </div>
//       </section>
//       <section className="au-sec">
//         <div className="container au-split">
//           <div>
//             <h2>Why Choose Us</h2>
//             <p>A convenient way to explore real estate.</p>
//           </div>
//           <ul className="au-why">{reasons.map(([Icon, t]) => <li key={t}><i><Icon size={22} /></i>{t}</li>)}</ul>
//         </div>
//       </section>
//       <section className="au-sec">
//         <div className="container">
//           <div className="au-note">
//             <div>
//               <h2>Our Commitment</h2>
//               <p>We encourage clear and accurate advertisements. Listing information and verification status should be presented honestly. Please review property documents independently and seek professional advice before any transaction.</p>
//             </div>
//             <Link to="/contact" className="btn btn-gold">Contact Us</Link>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Trees,
  Home,
  Building2,
  Store,
  Sprout,
  KeyRound,
  HardHat,
  Search,
  Image,
  MapPin,
  Users,
  FilePlus,
  BookOpen,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

const css = `
.au {
  background: #ffffff;
  color: #0b2a5b;
  overflow-x: hidden;
}

.au .container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 20px;
}

.au ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

/* Hero Banner */
.au-hero {
  position: relative;
  min-height: 290px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 56px 20px;
  color: #ffffff;
  background:
    linear-gradient(120deg, rgba(7, 25, 56, 0.92), rgba(11, 42, 91, 0.78)),
    url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80')
      center/cover no-repeat;
}

.au-hero-inner {
  max-width: 680px;
}

.au-eyebrow {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #c8963e;
  margin-bottom: 10px;
}

.au-hero .au-eyebrow {
  color: #f4d28b;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.22);
  padding: 6px 14px;
  border-radius: 999px;
}

.au-hero h1 {
  font-size: clamp(32px, 4.2vw, 48px);
  line-height: 1.12;
  margin: 0 0 12px;
  font-weight: 800;
  color: #ffffff;
}

.au-hero h1 span {
  color: #f4d28b;
}

.au-hero p {
  font-size: 16.5px;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.88);
  margin: 0;
}

/* Common Section Styles */
.au-sec {
  padding: 64px 0;
}

.au-alt {
  background: #f4f7fb;
}

.au-head {
  text-align: center;
  max-width: 620px;
  margin: 0 auto 36px;
}

.au-sec h2 {
  font-size: clamp(25px, 2.8vw, 32px);
  color: #0b2a5b;
  margin: 0 0 10px;
  line-height: 1.2;
}

.au-sub {
  color: #536275;
  font-size: 15.5px;
  line-height: 1.6;
  margin: 0;
}

/* Who We Are - Balanced Pill Grid */
.au-users {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.au-users li {
  background: #ffffff;
  border: 1.5px solid #dce4f0;
  color: #0b2a5b;
  padding: 12px 22px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 14.5px;
  box-shadow: 0 4px 12px rgba(11, 42, 91, 0.04);
  transition: all 0.2s ease;
}

.au-users li:hover {
  border-color: #c8963e;
  transform: translateY(-2px);
}

/* Vision & Mission Cards */
.au-vm {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 24px;
  align-items: stretch;
}

.au-vision-card {
  background: linear-gradient(145deg, #0b2a5b 0%, #103775 100%);
  color: #ffffff;
  border-radius: 20px;
  padding: 36px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-shadow: 0 16px 34px rgba(11, 42, 91, 0.14);
}

.au-vision-card .au-eyebrow {
  color: #f4d28b;
}

.au-vision-card h2 {
  color: #ffffff;
  margin-bottom: 12px;
}

.au-vision-card p {
  font-size: 18px;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.92);
  margin: 0;
}

.au-mission-card {
  background: #ffffff;
  border: 1px solid #e2e8f2;
  border-radius: 20px;
  padding: 36px;
  box-shadow: 0 10px 26px rgba(11, 42, 91, 0.05);
}

.au-mission-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
}

.au-mission-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 12px;
  background: #f4f7fb;
  font-size: 14px;
  font-weight: 500;
  color: #152b4f;
  line-height: 1.4;
}

/* Make the 7th item span neatly across both columns */
.au-mission-list li:last-child {
  grid-column: 1 / -1;
}

.au-mission-list svg {
  color: #c8963e;
  flex-shrink: 0;
  margin-top: 1px;
}

/* What You Can Discover - Balanced 3D-feel Cards */
.au-types {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.au-types li {
  background: #ffffff;
  border: 1px solid #e3e9f2;
  border-radius: 16px;
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  font-weight: 700;
  font-size: 15px;
  color: #0b2a5b;
  box-shadow: 0 6px 18px rgba(11, 42, 91, 0.04);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.au-types li:hover {
  transform: translateY(-4px);
  border-color: #c8963e;
  box-shadow: 0 12px 24px rgba(11, 42, 91, 0.09);
}

.au-type-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #fdf6e9;
  color: #b8862d;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.au-types li:first-child {
  grid-column: span 2;
  background: #0b2a5b;
  border-color: #0b2a5b;
  color: #ffffff;
  justify-content: space-between;
}

.au-types li:first-child .au-type-icon {
  background: rgba(255, 255, 255, 0.14);
  color: #f4d28b;
}

/* Why Choose Us - Balanced 3x2 Grid */
.au-why {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.au-why li {
  background: #ffffff;
  border: 1px solid #e3e9f2;
  border-radius: 16px;
  padding: 22px 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  font-weight: 600;
  font-size: 15px;
  color: #0b2a5b;
  box-shadow: 0 6px 16px rgba(11, 42, 91, 0.04);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.au-why li:hover {
  transform: translateY(-3px);
  border-color: #0b2a5b;
}

.au-why-icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: #0b2a5b;
  color: #f4d28b;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

/* Our Commitment CTA */
.au-note {
  background: #f4f7fb;
  border: 1px solid #dce4f0;
  border-left: 6px solid #c8963e;
  border-radius: 18px;
  padding: 32px 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.au-note-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.au-note-head svg {
  color: #c8963e;
}

.au-note h2 {
  margin: 0;
  font-size: 24px;
}

.au-note p {
  margin: 0;
  color: #4c5b70;
  font-size: 15px;
  line-height: 1.7;
  max-width: 720px;
}

.au-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #c8963e;
  color: #ffffff;
  font-weight: 700;
  padding: 13px 26px;
  border-radius: 10px;
  text-decoration: none;
  white-space: nowrap;
  transition: background 0.2s ease, transform 0.2s ease;
}

.au-btn:hover {
  background: #b0802e;
  transform: translateY(-2px);
}

/* Tablet */
@media (max-width: 960px) {
  .au-vm {
    grid-template-columns: 1fr;
  }

  .au-types {
    grid-template-columns: repeat(2, 1fr);
  }

  .au-why {
    grid-template-columns: repeat(2, 1fr);
  }

  .au-note {
    flex-direction: column;
    align-items: flex-start;
  }
}

/* Mobile */
@media (max-width: 600px) {
  .au-sec {
    padding: 46px 0;
  }

  .au-hero {
    min-height: 240px;
    padding: 40px 16px;
  }

  .au-vision-card,
  .au-mission-card,
  .au-note {
    padding: 24px 18px;
  }

  .au-mission-list,
  .au-why {
    grid-template-columns: 1fr;
  }

  .au-types {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .au-types li {
    padding: 16px 14px;
    font-size: 13.5px;
  }

  .au-types li:first-child {
    grid-column: span 2;
  }
}
`;

const users = [
  'Property buyers and sellers',
  'Homeowners and tenants',
  'Real-estate agents',
  'Builders and developers',
  'Property investors',
];

const mission = [
  'Make property discovery easy',
  'Connect buyers with sellers and owners',
  'Offer diverse property categories',
  'Help users explore across locations',
  'Support builders and professionals',
  'Encourage transparent listings',
  'Create a user-friendly marketplace',
];

const types = [
  [Trees, 'Residential plots and land'],
  [Home, 'Independent houses and villas'],
  [Building2, 'Apartments and flats'],
  [Store, 'Commercial properties'],
  [Sprout, 'Agricultural land'],
  [KeyRound, 'Rental homes and commercial spaces'],
  [HardHat, 'New residential projects'],
];

const reasons = [
  [Search, 'Search by type and location'],
  [Image, 'Explore photographs and details'],
  [MapPin, 'Discover listings across locations'],
  [Users, 'Connect with owners and advertisers'],
  [FilePlus, 'Submit property listings'],
  [BookOpen, 'Access property guides'],
];

export default function About() {
  return (
    <div className="au">
      <style>{css}</style>

      {/* Hero */}
      <section className="au-hero">
        <div className="au-hero-inner">
          <span className="au-eyebrow">Naam Mugavari Real Estate</span>
          <h1>
            About <span>Us</span>
          </h1>
          <p>
            Naam Mugavari means &ldquo;our address&rdquo;. Let us help you find yours with clarity
            and confidence.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="au-sec">
        <div className="container">
          <div className="au-head">
            <span className="au-eyebrow">Who We Are</span>
            <h2>Built for Every Real Estate Need</h2>
            <p className="au-sub">
              A digital real-estate platform where users explore listings, compare options and
              connect with interested parties.
            </p>
          </div>
          <ul className="au-users">
            {users.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="au-sec au-alt">
        <div className="container au-vm">
          <div className="au-vision-card">
            <span className="au-eyebrow">Our Direction</span>
            <h2>Our Vision</h2>
            <p>
              To become a trusted destination for property discovery across India, where finding the
              right property is simple, transparent and accessible.
            </p>
          </div>

          <div className="au-mission-card">
            <span className="au-eyebrow">Our Purpose</span>
            <h2>Our Mission</h2>
            <p className="au-sub">Making every property search simpler and smarter.</p>
            <ul className="au-mission-list">
              {mission.map((t) => (
                <li key={t}>
                  <Check size={17} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What You Can Discover */}
      <section className="au-sec">
        <div className="container">
          <div className="au-head">
            <span className="au-eyebrow">Categories</span>
            <h2>What You Can Discover</h2>
            <p className="au-sub">Property choices for different needs.</p>
          </div>
          <ul className="au-types">
            {types.map(([Icon, t]) => (
              <li key={t}>
                <span className="au-type-icon">
                  <Icon size={24} />
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="au-sec au-alt">
        <div className="container">
          <div className="au-head">
            <span className="au-eyebrow">Advantages</span>
            <h2>Why Choose Us</h2>
            <p className="au-sub">A convenient way to explore real estate.</p>
          </div>
          <ul className="au-why">
            {reasons.map(([Icon, t]) => (
              <li key={t}>
                <span className="au-why-icon">
                  <Icon size={20} />
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="au-sec">
        <div className="container">
          <div className="au-note">
            <div>
              <div className="au-note-head">
                <ShieldCheck size={24} />
                <h2>Our Commitment</h2>
              </div>
              <p>
                We encourage clear and accurate advertisements. Listing information and verification
                status should be presented honestly. Please review property documents independently
                and seek professional advice before any transaction.
              </p>
            </div>
            <Link to="/contact" className="au-btn">
              Contact Us <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}