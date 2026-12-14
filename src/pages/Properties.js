import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import PropertyCard from '../components/PropertyCard';

export default function Properties() {
  const [params, setParams] = useSearchParams();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const type = params.get('type') || 'Any';
  const search = params.get('search') || '';

  useEffect(() => {
    setLoading(true);
    api.list({ type, search }).then(setList).catch(() => setList([])).finally(() => setLoading(false));
  }, [type, search]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'Any') next.delete(key);
    else next.set(key, value);
    setParams(next);
  };

  return (
    <section className="section page-top">
      <div className="container">
        <h2 className="section-title">Our <span>Properties</span></h2>

        <div className="filters">
          <input placeholder="Search by title or location" value={search} onChange={(e) => update('search', e.target.value)} />
          <select value={type} onChange={(e) => update('type', e.target.value)}>
            <option>Any</option>
            <option>Plot</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>House</option>
            <option>Commercial</option>
          </select>
        </div>

        {loading ? (
          <p className="center muted">Loading...</p>
        ) : list.length === 0 ? (
          <p className="center muted">No properties match your search.</p>
        ) : (
          <div className="grid">{list.map((p) => <PropertyCard key={p._id} property={p} />)}</div>
        )}
      </div>
    </section>
  );
}
