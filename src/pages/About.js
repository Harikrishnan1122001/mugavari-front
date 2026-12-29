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
import { Trees, Home, Building2, Store, Sprout, KeyRound, HardHat, Search, Image, MapPin, Users, FilePlus, BookOpen, Handshake, TrendingUp, Briefcase } from 'lucide-react';
const css = `
.au h1, .au h2 { line-height: 1.15; }
.au h2 { color: var(--navy); font-size: clamp(22px, 2.2vw, 26px); margin-bottom: 10px; }
.au ul, .au ol { list-style: none; padding: 0; margin: 0; }
.au svg { flex-shrink: 0; }
.au-hero { display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; min-height: 240px; padding: 36px 16px; color: var(--white);
  background: linear-gradient(rgba(11,42,91,.85), rgba(11,42,91,.75)), url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80') center/cover; }
.au .au-hero h1 { font-size: clamp(28px, 3.2vw, 38px); color: var(--white); }
.au-hero h1 span { color: var(--gold-light); }
.au-hero p { margin-top: 8px; font-size: 16px; }
.au-sec { padding: 72px 0; }
.au-alt { background: var(--bg); }
.au-head { text-align: center; max-width: 640px; margin: 0 auto 36px; }
/* Who We Are */
.au .au-users { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
.au-users li { display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center; padding: 28px 14px; background: var(--white); border-radius: 12px; border-bottom: 4px solid var(--gold); box-shadow: var(--shadow); font-weight: 600; color: var(--navy); }
.au-users i { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: var(--navy); color: var(--gold-light); }
.au-vision { background: var(--navy); color: var(--white); padding: 64px 0; }
.au-vision h2 { color: var(--gold-light); font-size: 18px; }
.au-vision p { font-size: clamp(17px, 1.6vw, 20px); line-height: 1.6; max-width: 900px; }
/* Our Mission: title tile + 7 goals = 8 equal cells */
.au .au-mission { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; counter-reset: goal; }
.au-intro { display: flex; flex-direction: column; justify-content: center; padding: 24px; border-radius: 12px; background: var(--navy); color: var(--white); }
.au .au-intro h2 { color: var(--gold-light); }
.au-goal { counter-increment: goal; min-height: 150px; padding: 24px; border-radius: 12px; border: 1px solid #dfe4ee; background: var(--white); font-weight: 600; color: var(--navy); }
.au-goal::before { content: counter(goal, decimal-leading-zero); display: block; margin-bottom: 20px; font-size: 30px; line-height: 1; color: var(--gold); }
/* Why Choose Us */
.au .au-why { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: #dfe4ee; border: 1px solid #dfe4ee; border-radius: 12px; overflow: hidden; }
.au-why li { display: flex; align-items: center; gap: 18px; padding: 30px 24px; background: var(--white); font-weight: 600; color: var(--navy); }
.au-why i { display: grid; place-items: center; width: 56px; height: 56px; flex-shrink: 0; border-radius: 12px; border: 2px solid var(--gold); color: var(--gold); }
.au .au-types { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 28px; }
.au-types li { display: flex; flex-direction: column; justify-content: space-between; gap: 36px; min-height: 160px; padding: 22px; background: var(--white); border-radius: 6px; box-shadow: var(--shadow); font-weight: 600; color: var(--navy); }
.au-types svg { color: var(--gold); }
.au-types li:first-child { grid-column: span 2; background: var(--navy); color: var(--white); font-size: 17px; }
.au-note { display: grid; grid-template-columns: 1fr auto; gap: 32px; align-items: center; border-left: 6px solid var(--gold); background: var(--bg); padding: 36px; }
.au-note p { line-height: 1.7; max-width: 720px; }
@media (max-width: 900px) {
  .au-sec { padding: 48px 0; }
  .au-note { grid-template-columns: 1fr; gap: 24px; }
  .au .au-users { grid-template-columns: repeat(6, 1fr); }
  .au-users li { grid-column: span 2; }
  .au-users li:nth-child(n+4) { grid-column: span 3; }
  .au .au-mission, .au .au-why, .au .au-types { grid-template-columns: 1fr 1fr; }
  .au-types li { padding: 16px; }
}
@media (max-width: 560px) {
  .au .au-users, .au .au-mission, .au .au-why { grid-template-columns: 1fr; }
  .au .au-users li { grid-column: auto; }
  .au-goal { min-height: 0; }
}
`;
const users = [
  [Handshake, 'Property buyers and sellers'], [Home, 'Homeowners and tenants'], [Briefcase, 'Real-estate agents'],
  [HardHat, 'Builders and developers'], [TrendingUp, 'Property investors'],
];
const mission = ['Make property discovery easy', 'Connect buyers with sellers and owners', 'Offer diverse property categories',
  'Help users explore across locations', 'Support builders and professionals', 'Encourage transparent listings', 'Create a user-friendly marketplace'];
const types = [
  [Trees, 'Residential plots and land'], [Home, 'Independent houses and villas'], [Building2, 'Apartments and flats'],
  [Store, 'Commercial properties'], [Sprout, 'Agricultural land'], [KeyRound, 'Rental homes and commercial spaces'],
  [HardHat, 'New residential projects'],
];
const reasons = [
  [Search, 'Search by type and location'], [Image, 'Explore photographs and details'], [MapPin, 'Discover listings across locations'],
  [Users, 'Connect with owners and advertisers'], [FilePlus, 'Submit property listings'], [BookOpen, 'Access property guides'],
];
export default function About() {
  return (
    <div className="au">
      <style>{css}</style>
      <section className="au-hero">
        <h1>About <span>Us</span></h1>
        <p>Naam Mugavari means &ldquo;our address&rdquo;. Let us help you find yours.</p>
      </section>
      <section className="au-sec au-alt">
        <div className="container">
          <div className="au-head">
            <h2>Who We Are</h2>
            <p>A digital real-estate platform where users explore listings, compare options and connect with interested parties.</p>
          </div>
          <ul className="au-users">{users.map(([Icon, t]) => <li key={t}><i><Icon size={28} /></i>{t}</li>)}</ul>
        </div>
      </section>
      <section className="au-vision">
        <div className="container">
          <h2>Our Vision</h2>
          <p>To become a trusted destination for property discovery across India, where finding the right property is simple, transparent and accessible.</p>
        </div>
      </section>
      <section className="au-sec">
        <div className="container">
          <ol className="au-mission">
            <li className="au-intro">
              <h2>Our Mission</h2>
              <p>Making every property search simpler and smarter.</p>
            </li>
            {mission.map((t) => <li className="au-goal" key={t}>{t}</li>)}
          </ol>
        </div>
      </section>
      <section className="au-sec au-alt">
        <div className="container">
          <h2>What You Can Discover</h2>
          <p>Property choices for different needs.</p>
          <ul className="au-types">{types.map(([Icon, t]) => <li key={t}><Icon size={30} />{t}</li>)}</ul>
        </div>
      </section>
      <section className="au-sec">
        <div className="container">
          <div className="au-head">
            <h2>Why Choose Us</h2>
            <p>A convenient way to explore real estate.</p>
          </div>
          <ul className="au-why">{reasons.map(([Icon, t]) => <li key={t}><i><Icon size={26} /></i>{t}</li>)}</ul>
        </div>
      </section>
      <section className="au-sec">
        <div className="container">
          <div className="au-note">
            <div>
              <h2>Our Commitment</h2>
              <p>We encourage clear and accurate advertisements. Listing information and verification status should be presented honestly. Please review property documents independently and seek professional advice before any transaction.</p>
            </div>
            <Link to="/contact" className="btn btn-gold">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}