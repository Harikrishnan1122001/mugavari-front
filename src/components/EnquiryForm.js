import React, { useState } from 'react';
import { api } from '../api';

export default function EnquiryForm({ property }) {
  const blank = { name: '', phone: '', website: '', message: property ? `I am interested in "${property.title}".` : '' };
  const [f, setF] = useState(blank);
  const [state, setState] = useState({ busy: false, done: false, error: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, done: false, error: '' });
    try {
      await api.sendLead({ ...f, property: property?._id });
      setF(blank);
      setState({ busy: false, done: true, error: '' });
    } catch (err) {
      setState({ busy: false, done: false, error: err.message });
    }
  };
  if (state.done) return <p className="enquiry ok">Enquiry sent. Our team will call you soon.</p>;
  return (
    <form className="enquiry" onSubmit={submit}>
      <h3>Request a call back</h3>
      {state.error && <div className="alert">{state.error}</div>}
      <input placeholder="Your name" value={f.name} onChange={set('name')} required maxLength={80} />
      <input type="tel" placeholder="Mobile number" value={f.phone} onChange={set('phone')} required pattern="\+?[0-9 ]{10,15}" />
      <textarea rows={3} placeholder="Message" value={f.message} onChange={set('message')} maxLength={1000} />
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set('website')} />
      <button className="btn btn-gold block" disabled={state.busy}>{state.busy ? 'Sending...' : 'Send enquiry'}</button>
    </form>
  );
}
