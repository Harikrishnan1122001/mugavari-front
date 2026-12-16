import React, { useState } from 'react';
import { api } from '../api';
import { WHATSAPP } from '../contact';

export default function EnquiryForm({ property }) {
  const blank = { name: '', phone: '', website: '', message: property ? `I am interested in "${property.title}".` : '' };
  const [f, setF] = useState(blank);
  const [state, setState] = useState({ busy: false, done: false, error: '' });
  const [link, setLink] = useState(WHATSAPP);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, done: false, error: '' });
    const url = `${WHATSAPP}?text=${encodeURIComponent(`New enquiry - Naam Mugavari\nName: ${f.name}\nMobile: ${f.phone}\nMessage: ${f.message}`)}`;
    setLink(url);
    if (!f.website) window.open(url, '_blank', 'noopener');
    try {
      await api.sendLead({ ...f, property: property?._id });
      setF(blank);
      setState({ busy: false, done: true, error: '' });
    } catch (err) {
      setState({ busy: false, done: false, error: err.message });
    }
  };
  if (state.done) return <p className="enquiry ok">Enquiry saved. Press Send in WhatsApp to message us. <a href={link} target="_blank" rel="noreferrer"><b>Open WhatsApp</b></a></p>;
  return (
    <form className="enquiry" onSubmit={submit}>
      <h3>Request a call back</h3>
      {state.error && <div className="alert">{state.error}</div>}
      <input placeholder="Your name" value={f.name} onChange={set('name')} required maxLength={80} />
      <input type="tel" placeholder="Mobile number" value={f.phone} onChange={set('phone')} required pattern="\+?[0-9 ]{10,15}" />
      <textarea rows={3} placeholder="Message" value={f.message} onChange={set('message')} maxLength={1000} />
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set('website')} />
      <button className="btn btn-gold block" disabled={state.busy}>{state.busy ? 'Sending...' : 'Send on WhatsApp'}</button>
    </form>
  );
}
