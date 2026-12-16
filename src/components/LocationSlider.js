import React from 'react';

export const CITIES = ['Chennai', 'Madurai', 'Salem', 'Coimbatore', 'Tiruchirappalli', 'Dindigul', 'Tirunelveli', 'Erode'];

const style = {
  display: 'block', width: '100%', maxWidth: 360, margin: '14px auto', padding: '12px 14px',
  border: '1px solid var(--navy)', borderRadius: 8, background: 'var(--white)', color: 'var(--navy)',
  fontWeight: 600, cursor: 'pointer',
};

export default function LocationSlider({ value = '', onPick }) {
  return (
    <select aria-label="Select location" style={style} value={CITIES.includes(value) ? value : ''} onChange={(e) => onPick(e.target.value)}>
      <option value="">Select location</option>
      {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
    </select>
  );
}