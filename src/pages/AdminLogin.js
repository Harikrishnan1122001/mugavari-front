import React, { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { api } from '../api';
export default function AdminLogin() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  // Already signed in: skip the form
  if (localStorage.getItem('admin_token')) return <Navigate to="/admin" replace />;
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { token } = await api.login(form.email, form.password);
      localStorage.setItem('admin_token', token);
      nav('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="login-page">
      <form className="login-box" onSubmit={submit}>
        <div className="login-icon"><Lock size={26} /></div>
        <h2>Admin Login</h2>
        <p className="muted">Naam Mugavari property management</p>
        {error && <div className="alert">{error}</div>}
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button className="btn btn-gold block" disabled={busy}>{busy ? 'Signing in...' : 'Sign In'}</button>
        <Link to="/" className="back-link">← Back to website</Link>
      </form>
    </div>
  );
}