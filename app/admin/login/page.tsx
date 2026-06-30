'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function LoginPage() {
  const [creds, setCreds] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(creds),
      });
      if (res.ok) router.push('/admin/dashboard');
      else { const d = await res.json(); setError(d.error || 'Login failed'); }
    } catch { setError('Network error. Please try again.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="login-logo">
          <Image src="/assets/images/logo-icon.svg" alt="Logo" width={60} height={60} />
          <div style={{marginTop:12}}>
            <span className="logo-khan" style={{fontFamily:'Oswald,sans-serif', fontSize:'1.8rem', color:'var(--navy)', letterSpacing:'0.1em', fontWeight:700}}>KHAN</span>
            <span className="logo-construction" style={{fontFamily:'Oswald,sans-serif', fontSize:'0.9rem', color:'var(--text-lt)', letterSpacing:'0.2em', textTransform:'uppercase', display:'block'}}>CONSTRUCTION</span>
          </div>
        </div>
        <h2 className="login-title">Admin Login</h2>
        {error && <div className="login-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="admin-form-group">
            <label>Username</label>
            <input
              type="text" placeholder="Enter username" required
              value={creds.username}
              onChange={e => setCreds({...creds, username: e.target.value})}
            />
          </div>
          <div className="admin-form-group">
            <label>Password</label>
            <input
              type="password" placeholder="Enter password" required
              value={creds.password}
              onChange={e => setCreds({...creds, password: e.target.value})}
            />
          </div>
          <button type="submit" className="btn btn-gold full-width" style={{marginTop:8}} disabled={loading}>
            {loading ? 'Logging in...' : 'Login to Admin Panel'}
          </button>
        </form>
        <p style={{textAlign:'center', marginTop:20, fontSize:'0.8rem', color:'var(--text-lt)'}}>
          Default: admin / Admin@Khan123
        </p>
      </div>
    </div>
  );
}
