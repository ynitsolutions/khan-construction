'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) { setStatus('success'); setForm({ name: '', phone: '', service: '', message: '' }); }
      else setStatus('error');
    } catch { setStatus('error'); }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>Your Name</label>
          <input type="text" placeholder="Full Name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Mobile Number</label>
          <input type="tel" placeholder="Phone Number" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        </div>
      </div>
      <div className="form-group">
        <label>Service</label>
        <select required value={form.service} onChange={e => setForm({...form, service: e.target.value})}>
          <option value="">Select Service</option>
          <option>House / Home Construction</option>
          <option>Building Construction</option>
          <option>Complex Construction</option>
          <option>Renovation &amp; Extension</option>
          <option>Supervision &amp; Project Management</option>
        </select>
      </div>
      <div className="form-group">
        <label>Your Message</label>
        <textarea rows={4} placeholder="Describe your project..." required value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
      </div>
      <button type="submit" className="btn btn-gold full-width" disabled={status === 'loading'}>
        <i className="fa fa-paper-plane" /> {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>
      {status === 'success' && <p style={{color:'#16a34a', textAlign:'center', marginTop:12}}>✅ Your message has been sent! We&apos;ll contact you soon.</p>}
      {status === 'error' && <p style={{color:'#dc2626', textAlign:'center', marginTop:12}}>❌ Something went wrong. Please try again.</p>}
    </form>
  );
}
