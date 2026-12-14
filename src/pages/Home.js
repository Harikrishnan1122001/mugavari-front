import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Home as HomeIcon, Search, ShieldCheck, Handshake, Building2, Headset, ArrowRight } from 'lucide-react';
import { api } from '../api';
import PropertyCard from '../components/PropertyCard';

const categories = [
  { type: 'Plot', title: 'Residential Plots', sub: 'Build Your Future' },
  { type: 'Villa', title: 'Modern Villas', sub: 'Live in Luxury' },
  { type: 'Apartment', title: 'Apartments', sub: 'Modern Living, Better Life' },
];

const features = [
  { icon: ShieldCheck, text: 'Trusted & Transparent Deals' },
  { icon: Handshake, text: 'Expert Guidance' },
  { icon: Building2, text: 'Prime Locations Across Tamil Nadu' },
  { icon: Headset, text: 'Dedicated Support' },
];

export default function Home() {
  const nav = useNavigate();
  const [props, setProps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState({ location: '', type: 'Any' });

  useEffect(() => {
    api.list().then(setProps).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (search.location) p.set('search', search.location);
    if (search.type !== 'Any') p.set('type', search.type);
    nav(`/properties?${p.toString()}`);
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <h1>Find Your Dream <br />Property in <span>Tamil Nadu</span></h1>
          <p className="hero-sub">Plots, Villas and Homes – For a Better Tomorrow</p>
          <div className="hero-btns">
            <Link to="/properties" className="btn btn-gold">Explore Properties <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn btn-outline">Talk to Our Team</Link>
          </div>
        </div>
      </section>

      <div className="container">
        <form className="search-bar" onSubmit={submit}>
          <label>
            <MapPin size={20} />
            <div>
              <small>Location</small>
              <input
                placeholder="Chennai, Madurai..."
                value={search.location}
                onChange={(e) => setSearch({ ...search, location: e.target.value })}
              />
            </div>
          </label>
          <label>
            <HomeIcon size={20} />
            <div>
              <small>Property Type</small>
              <select value={search.type} onChange={(e) => setSearch({ ...search, type: e.target.value })}>
                <option>Any</option>
                <option>Plot</option>
                <option>Villa</option>
                <option>Apartment</option>
                <option>House</option>
                <option>Commercial</option>
              </select>
            </div>
          </label>
          <button className="btn btn-gold" type="submit"><Search size={18} /> Search Properties</button>
        </form>

        <div className="category-grid">
          {categories.map((c) => (
            <Link key={c.type} to={`/properties?type=${c.type}`} className={`category cat-${c.type.toLowerCase()}`}>
              <div className="category-bar">
                <div>
                  <h4>{c.title}</h4>
                  <small>{c.sub}</small>
                </div>
                <span className="circle"><ArrowRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div>

        <div className="features">
          {features.map(({ icon: Icon, text }) => (
            <div key={text} className="feature"><Icon size={26} /> <span>{text}</span></div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured <span>Listings</span></h2>
          <p className="section-sub">Hand-picked plots, villas and homes across Tamil Nadu</p>

          {loading ? (
            <p className="center muted">Loading properties...</p>
          ) : props.length === 0 ? (
            <p className="center muted">No properties listed yet. Please check back soon.</p>
          ) : (
            <div className="grid">
              {props.slice(0, 9).map((p) => <PropertyCard key={p._id} property={p} />)}
            </div>
          )}

          {props.length > 9 && (
            <div className="center" style={{ marginTop: 32 }}>
              <Link to="/properties" className="btn btn-navy">View All Properties</Link>
            </div>
          )}
        </div>
      </section>

      <section className="section about-teaser">
        <div className="container about-grid">
          <div>
            <h2 className="section-title left">About <span>Your Realty</span></h2>
            <p>
              We help families and investors find genuine, legally clear properties across Tamil Nadu.
              From DTCP-approved plots to modern villas and apartments, our team guides you at every step.
            </p>
            <Link to="/about" className="btn btn-navy">Know More About Us</Link>
          </div>
          <div className="stats">
            <div><b>500+</b><span>Happy Families</span></div>
            <div><b>10+</b><span>Years Experience</span></div>
            <div><b>100%</b><span>Clear Titles</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
