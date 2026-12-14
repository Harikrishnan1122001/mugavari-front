import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { media, inr } from '../api';

export default function PropertyCard({ property }) {
  const cover = property.images?.[0];
  return (
    <Link to={`/properties/${property._id}`} className={`card ${property.soldOut ? 'is-sold' : ''}`}>
      <div className="card-img">
        {cover ? <img src={media(cover)} alt={property.title} loading="lazy" /> : <div className="no-img">No Image</div>}
        <span className="tag">{property.propertyType}</span>
        {property.soldOut && <span className="sold-badge">SOLD OUT</span>}
      </div>
      <div className="card-body">
        <h3>{property.title}</h3>
        {property.location && (
          <p className="muted"><MapPin size={14} /> {property.location}</p>
        )}
        <p className="price">{inr(property.price)}</p>
      </div>
    </Link>
  );
}
