import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Handshake, Building2, Headset } from 'lucide-react';

const values = [
  { icon: ShieldCheck, title: 'Trusted & Transparent', text: 'Every property goes through document verification so you buy with confidence.' },
  { icon: Handshake, title: 'Expert Guidance', text: 'Our advisors walk with you from site visit to registration.' },
  { icon: Building2, title: 'Prime Locations', text: 'Carefully chosen plots, villas and apartments across Tamil Nadu.' },
  { icon: Headset, title: 'Dedicated Support', text: 'Friendly, responsive help before and after you buy.' },
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>About <span>Us</span></h1>
          <p>Plots, Villas and Homes – For a Better Tomorrow</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div>
            <h2 className="section-title left">Who <span>We Are</span></h2>
            <p>
              Your Realty is a Tamil Nadu based real estate agency focused on honest dealings and
              long-term value. We specialise in residential plots, modern villas and apartments for
              families, first-time buyers and investors.
            </p>
            <p>
              Our mission is simple: make buying property clear, safe and stress-free. We share every
              detail up front - pricing, approvals and documentation - so there are no surprises.
            </p>
            <Link to="/properties" className="btn btn-navy">Browse Properties</Link>
          </div>
          <div className="stats">
            <div><b>500+</b><span>Happy Families</span></div>
            <div><b>10+</b><span>Years Experience</span></div>
            <div><b>100%</b><span>Clear Titles</span></div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="section-title">Why <span>Choose Us</span></h2>
          <div className="values">
            {values.map(({ icon: Icon, title, text }) => (
              <div className="value" key={title}>
                <Icon size={32} />
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
