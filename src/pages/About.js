import React from 'react';
import { Link } from 'react-router-dom';
import { PHONE, TEL, WHATSAPP } from '../contact';
import { Phone, MessageCircle, Check, Trees, Home, Building2, Store, Sprout, KeyRound, HardHat, Search, Image, MapPin, Users, FilePlus, BookOpen } from 'lucide-react';
const css = `
.au { text-align: center; }
.au h2 { color: var(--navy); font-size: 28px; margin-bottom: 8px; }
.au-hero { display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: var(--white); text-align: left; }
.au-copy { padding: 48px 40px; justify-self: end; max-width: 600px; }
.au-copy h1 { font-size: clamp(28px, 3.6vw, 42px); line-height: 1.15; }
.au-copy h1 span { display: block; }
.au-copy h1 span:last-child { color: var(--gold-light); }
.au-copy p { margin: 14px 0 22px; line-height: 1.7; }
.au-btns { display: flex; flex-wrap: wrap; gap: 12px; }
.au-photo { min-height: 300px; border-radius: 120px 0 0 0; background: url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80') center/cover; }
.au-sec { padding: 56px 0; }
.au-alt { background: var(--bg); }
.au-row { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-top: 26px; }
.au-pills li { border: 2px solid var(--gold); border-radius: 40px; padding: 10px 22px; font-weight: 600; color: var(--navy); }
.au-two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; text-align: left; }
.au-box { background: var(--white); border-radius: 20px; padding: 34px; box-shadow: var(--shadow); }
.au-box.dark { background: var(--navy); color: var(--white); display: flex; flex-direction: column; justify-content: center; }
.au-box.dark h2 { color: var(--gold-light); }
.au-box.dark p { font-size: 21px; line-height: 1.6; }
.au-box ul { list-style: none; margin-top: 16px; }
.au-box li { display: flex; gap: 10px; align-items: center; padding: 9px 0; border-bottom: 1px solid #e2e7f0; }
.au-box svg { color: var(--gold); flex-shrink: 0; }
.au-types li { flex: 0 1 240px; background: var(--white); border-radius: 20px; box-shadow: var(--shadow); padding: 26px 18px; font-weight: 600; color: var(--navy); }
.au i { display: grid; place-items: center; width: 60px; height: 60px; margin: 0 auto 14px; border-radius: 50%; background: var(--navy); color: var(--gold-light); }
.au-why li { flex: 0 1 320px; background: var(--white); border-bottom: 4px solid var(--gold); border-radius: 12px; padding: 24px 18px; font-weight: 600; color: var(--navy); }
.au-note { max-width: 820px; margin: 0 auto; border: 2px dashed var(--gold); border-radius: 20px; padding: 32px; }
.au-note p { margin: 8px 0 20px; }
@media (max-width: 900px) {
  .au-hero, .au-two { grid-template-columns: 1fr; }
  .au-copy { padding: 32px 16px; justify-self: start; }
  .au-photo { min-height: 200px; border-radius: 70px 0 0 0; }
  .au-sec { padding: 40px 0; }
  .au-types li { flex-basis: 140px; }
}
`;
const users = ['Property buyers and sellers', 'Homeowners and tenants', 'Real-estate agents', 'Builders and developers', 'Property investors'];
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
        <div className="au-copy">
          <h1><span>Find the Place</span><span>You Call Home.</span></h1>
          <p>Naam Mugavari means &ldquo;our address&rdquo;. From your first plot to your family home, we help you choose with confidence.</p>
          <div className="au-btns">
            <a href={TEL} className="btn btn-gold"><Phone size={16} /> {PHONE}</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-outline"><MessageCircle size={16} /> WhatsApp us</a>
          </div>
        </div>
        <div className="au-photo" role="img" aria-label="Modern villa" />
      </section>
      <section className="au-sec">
        <div className="container">
          <h2>Who We Are</h2>
          <p>A digital real-estate platform where users explore listings, compare options and connect with interested parties.</p>
          <ul className="au-row au-pills">{users.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>
      <section className="au-sec au-alt">
        <div className="container au-two">
          <div className="au-box dark">
            <h2>Our Vision</h2>
            <p>To become a trusted destination for property discovery across India, where finding the right property is simple, transparent and accessible.</p>
          </div>
          <div className="au-box">
            <h2>Our Mission</h2>
            <p>Making every property search simpler and smarter.</p>
            <ul>{mission.map((t) => <li key={t}><Check size={18} />{t}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="au-sec">
        <div className="container">
          <h2>What You Can Discover</h2>
          <p>Property choices for different needs.</p>
          <ul className="au-row au-types">{types.map(([Icon, t]) => <li key={t}><i><Icon size={26} /></i>{t}</li>)}</ul>
        </div>
      </section>
      <section className="au-sec au-alt">
        <div className="container">
          <h2>Why Choose Us</h2>
          <p>A convenient way to explore real estate.</p>
          <ul className="au-row au-why">{reasons.map(([Icon, t]) => <li key={t}><i><Icon size={24} /></i>{t}</li>)}</ul>
        </div>
      </section>
      <section className="au-sec">
        <div className="container">
          <div className="au-note">
            <h2>Our Commitment</h2>
            <p>We encourage clear and accurate advertisements. Listing information and verification status should be presented honestly. Please review property documents independently and seek professional advice before any transaction.</p>
            <Link to="/contact" className="btn btn-gold">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}