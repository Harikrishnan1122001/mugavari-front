import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, Phone, ArrowLeft } from 'lucide-react';
import { api, media, inr } from '../api';

export default function PropertyDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [active, setActive] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(id).then((d) => { setP(d); setActive(0); }).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <div className="container section page-top center"><p>{error}</p></div>;
  if (!p) return <div className="container section page-top center muted">Loading...</div>;

  return (
    <section className="section page-top">
      <div className="container">
        <Link to="/properties" className="back"><ArrowLeft size={16} /> Back to properties</Link>

        <div className="detail-grid">
          <div>
            <div className="gallery-main">
              {p.images.length ? (
                <img src={media(p.images[active])} alt={p.title} />
              ) : (
                <div className="no-img">No Image</div>
              )}
              {p.soldOut && <span className="sold-badge big">SOLD OUT</span>}
            </div>
            {p.images.length > 1 && (
              <div className="thumbs">
                {p.images.map((img, i) => (
                  <img
                    key={img}
                    src={media(img)}
                    alt=""
                    className={i === active ? 'active' : ''}
                    onClick={() => setActive(i)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="detail-info">
            <span className="tag static">{p.propertyType}</span>
            <h1>{p.title}</h1>
            {p.location && <p className="muted"><MapPin size={15} /> {p.location}</p>}
            <p className="price big">{inr(p.price)}</p>
            {p.soldOut ? (
              <p className="sold-note">This property has been sold.</p>
            ) : (
              <Link to="/contact" className="btn btn-gold"><Phone size={16} /> Enquire Now</Link>
            )}
          </div>
        </div>

        <div className="detail-desc">
          <h3>Description</h3>
          <p style={{ whiteSpace: 'pre-line' }}>{p.description}</p>
        </div>

        {p.videos.length > 0 && (
          <div className="detail-desc">
            <h3>Videos</h3>
            <div className="video-grid">
              {p.videos.map((v) => (
                <video key={v} src={media(v)} controls preload="metadata" />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
