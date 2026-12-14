import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

const STATUS = ['New', 'Contacted', 'Site Visit', 'Closed', 'Lost'];
const date = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const today = () => new Date().toLocaleDateString('en-CA');
const wa = (p) => {
  const n = p.replace(/\D/g, '');
  return `https://wa.me/${n.length === 10 ? `91${n}` : n}`;
};
// Quote every cell and neutralise spreadsheet formulas typed by visitors
const cell = (v) => `"${String(v ?? '').replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;

export default function AdminLeads() {
  const [list, setList] = useState(null);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All');

  useEffect(() => {
    api.leads().then(setList).catch((e) => { setError(e.message); setList([]); });
  }, []);

  const save = async (id, data) => {
    try {
      const updated = await api.updateLead(id, data);
      setList((l) => l.map((x) => (x._id === id ? updated : x)));
      setError('');
    } catch (e) { setError(e.message); }
  };
  const remove = async (l) => {
    if (!window.confirm(`Delete the enquiry from ${l.name}?`)) return;
    try {
      await api.removeLead(l._id);
      setList((all) => all.filter((x) => x._id !== l._id));
    } catch (e) { setError(e.message); }
  };

  const rows = (list || []).filter((l) =>
    (status === 'All' || l.status === status) &&
    `${l.name} ${l.phone} ${l.property?.title || ''}`.toLowerCase().includes(q.toLowerCase()));

  const exportCsv = () => {
    const data = [['Date', 'Name', 'Phone', 'Property', 'Message', 'Status', 'Follow up', 'Note'],
      ...rows.map((l) => [date(l.createdAt), l.name, l.phone, l.property?.title, l.message, l.status, l.followUp, l.note])];
    const blob = new Blob(['\ufeff' + data.map((r) => r.map(cell).join(',')).join('\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `enquiries-${today()}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="admin">
      <header className="admin-bar">
        <div className="container admin-bar-inner">
          <Link to="/admin" className="btn btn-ghost">Back to dashboard</Link>
          <h3 className="admin-title">Enquiries</h3>
        </div>
      </header>
      <div className="container admin-body">
        {error && <div className="alert">{error}</div>}
        <div className="toolbar">
          <input placeholder="Search name, phone or property" value={q} onChange={(e) => setQ(e.target.value)} />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {['All', ...STATUS].map((s) => <option key={s}>{s}</option>)}
          </select>
          <button className="btn btn-navy" onClick={exportCsv} disabled={!rows.length}>Export CSV</button>
        </div>
        {!list ? <p className="muted">Loading...</p> : !rows.length ? <div className="empty">No enquiries to show.</div> : rows.map((l) => {
          const due = l.followUp && l.followUp <= today() && !['Closed', 'Lost'].includes(l.status);
          return (
            <article className={`lead ${due ? 'due' : ''}`} key={l._id}>
              <div>
                <b>{l.name}</b> <small>{date(l.createdAt)}{due ? ', follow-up due' : ''}</small>
                <p>{l.property?.title || 'General enquiry'}</p>
                <p className="muted">{l.message}</p>
                <a href={`tel:${l.phone}`}>Call {l.phone}</a>
                <a href={wa(l.phone)} target="_blank" rel="noreferrer">WhatsApp</a>
              </div>
              <div>
                <select value={l.status} onChange={(e) => save(l._id, { status: e.target.value })}>
                  {STATUS.map((s) => <option key={s}>{s}</option>)}
                </select>
                <input type="date" aria-label="Follow-up date" value={l.followUp} onChange={(e) => save(l._id, { followUp: e.target.value })} />
                <textarea rows={2} placeholder="Private note (saves when you click away)" defaultValue={l.note}
                  onBlur={(e) => e.target.value !== l.note && save(l._id, { note: e.target.value })} />
                <button className="link-danger" onClick={() => remove(l)}>Delete</button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
