import React from 'react';
import { Link } from 'react-router-dom';

const css = `
.a-wide { padding: 48px 0; }
.a-alt { background: var(--bg); }
.a-wide h2 { color: var(--navy); font-size: 26px; margin-bottom: 10px; }
.a-split { display: grid; grid-template-columns: 1fr 1.4fr; gap: 40px; align-items: center; }
.a-duo { display: grid; grid-template-columns: 1fr 1.6fr; gap: 20px; }
.a-card { background: var(--white); border-radius: var(--radius); box-shadow: var(--shadow); padding: 28px; }
.a-card h2 { font-size: 20px; }
.a-grid { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px; }
.a-grid li { background: var(--white); border: 1px solid #e2e7f0; border-left: 3px solid var(--gold); border-radius: 8px; padding: 14px 16px; font-size: 14px; color: var(--navy); }
.a-card .a-grid { margin-top: 16px; }
.a-three { grid-template-columns: repeat(3, 1fr); margin-top: 18px; }
.a-band { background: var(--navy); color: var(--white); padding: 40px 0; }
.a-band .container { display: flex; gap: 32px; align-items: center; justify-content: space-between; }
.a-band p { max-width: 760px; }
@media (max-width: 900px) { .a-split, .a-duo, .a-three { grid-template-columns: 1fr; } .a-band .container { flex-direction: column; align-items: flex-start; } }
`;

const sections = [
  ['Who We Are', 'A digital real-estate platform where users explore listings, compare options and connect with interested parties.',
    ['Property buyers and sellers', 'Homeowners and tenants', 'Real-estate agents', 'Builders and developers', 'Property investors']],
  ['Our Vision', 'To become a trusted destination for property discovery across India, where finding the right property is simple, transparent and accessible.', []],
  ['Our Mission', 'Making every property search simpler and smarter.',
    ['Make property discovery easy', 'Connect buyers with sellers and owners', 'Offer diverse property categories', 'Help users explore across locations',
      'Support builders and professionals', 'Encourage transparent listings', 'Create a user-friendly marketplace']],
  ['What You Can Discover', 'Property choices for different needs.',
    ['Residential plots and land', 'Independent houses and villas', 'Apartments and flats', 'Commercial properties', 'Agricultural land',
      'Rental homes and commercial spaces', 'New residential projects']],
  ['Why Choose Us', 'A convenient way to explore real estate.',
    ['Search by type and location', 'Explore photographs and details', 'Discover listings across locations', 'Connect with owners and advertisers',
      'Submit property listings', 'Access property guides']],
  ['Our Commitment', 'We encourage clear and accurate advertisements. Listing information and verification status should be presented honestly. Please review property documents independently and seek professional advice before any transaction.', []],
];

export default function About() {
  const [who, vision, mission, discover, why, commitment] = sections;
  const list = (items, extra = '') => <ul className={`a-grid ${extra}`}>{items.map((t) => <li key={t}>{t}</li>)}</ul>;
  return (
    <>
      <style>{css}</style>
      <section className="page-hero">
        <div className="container">
          <h1>About <span>Us</span></h1>
          <p>Your Address. Your Future. Your Dreams.</p>
        </div>
      </section>
      <section className="a-wide">
        <div className="container a-split">
          <div><h2>{who[0]}</h2><p>{who[1]}</p></div>
          {list(who[2])}
        </div>
      </section>
      <section className="a-wide a-alt">
        <div className="container a-duo">
          <div className="a-card"><h2>{vision[0]}</h2><p>{vision[1]}</p></div>
          <div className="a-card"><h2>{mission[0]}</h2><p>{mission[1]}</p>{list(mission[2])}</div>
        </div>
      </section>
      <section className="a-wide">
        <div className="container">
          <h2>{discover[0]}</h2>
          <p>{discover[1]}</p>
          {list(discover[2], 'a-three')}
        </div>
      </section>
      <section className="a-wide a-alt">
        <div className="container">
          <h2>{why[0]}</h2>
          <p>{why[1]}</p>
          {list(why[2], 'a-three')}
        </div>
      </section>
      <section className="a-band">
        <div className="container">
          <div><h3>{commitment[0]}</h3><p>{commitment[1]}</p></div>
          <Link to="/contact" className="btn btn-gold">Contact Us</Link>
        </div>
      </section>
    </>
  );
}