'use client';
import { useEffect, useState } from 'react';
import RichEditor from '@/components/admin/RichEditor';

interface Testimonial { id?:number; client_name:string; client_location:string; review:string; rating:number; sort_order:number; is_active:boolean; }
const empty: Testimonial = { client_name:'', client_location:'', review:'', rating:5, sort_order:0, is_active:true };

export default function TestimonialsAdmin() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [form, setForm] = useState<Testimonial>(empty);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/testimonials').then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(empty); setModal(true); };
  const openEdit = (t: Testimonial) => { setEditing(t); setForm(t); setModal(true); };

  const save = async () => {
    setSaving(true);
    const url = editing?.id ? `/api/testimonials/${editing.id}` : '/api/testimonials';
    const method = editing?.id ? 'PUT' : 'POST';
    await fetch(url, { method, headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) });
    setSaving(false); setModal(false); load();
  };

  const del = async (id: number) => {
    if (!confirm('Delete?')) return;
    await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1>Testimonials</h1>
        <button className="admin-btn admin-btn-gold" onClick={openNew}><i className="fa fa-plus" /> Add Review</button>
      </div>
      <div className="admin-card">
        <h2>Client Reviews ({items.length})</h2>
        <table className="admin-table">
          <thead><tr><th>Client</th><th>Location</th><th>Rating</th><th>Review</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {items.map(t => (
              <tr key={t.id}>
                <td><strong>{t.client_name}</strong></td>
                <td>{t.client_location}</td>
                <td>{'★'.repeat(t.rating)}</td>
                <td style={{maxWidth:200, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}} dangerouslySetInnerHTML={{__html: t.review.substring(0,80)+'...'}} />
                <td><span className={`badge ${t.is_active ? 'badge-green' : 'badge-red'}`}>{t.is_active ? 'Active' : 'Hidden'}</span></td>
                <td style={{display:'flex', gap:8}}>
                  <button className="admin-btn admin-btn-primary admin-btn-sm" onClick={() => openEdit(t)}><i className="fa fa-edit" /></button>
                  <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => del(t.id!)}><i className="fa fa-trash" /></button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={6} style={{textAlign:'center',padding:40,color:'var(--text-lt)'}}>No testimonials yet.</td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <h3>{editing ? 'Edit Testimonial' : 'Add Testimonial'}</h3>
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Client Name *</label>
                <input value={form.client_name} onChange={e => setForm({...form, client_name: e.target.value})} placeholder="Full name" />
              </div>
              <div className="admin-form-group">
                <label>Location</label>
                <input value={form.client_location} onChange={e => setForm({...form, client_location: e.target.value})} placeholder="City, State" />
              </div>
            </div>
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Rating (1-5)</label>
                <select value={form.rating} onChange={e => setForm({...form, rating: parseInt(e.target.value)})}>
                  {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Stars {'★'.repeat(r)}</option>)}
                </select>
              </div>
              <div className="admin-form-group">
                <label>Sort Order</label>
                <input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order: parseInt(e.target.value)})} />
              </div>
            </div>
            <RichEditor label="Review Text *" value={form.review} onChange={v => setForm({...form, review: v})} minHeight={120} />
            <div className="admin-form-group">
              <label style={{display:'flex',alignItems:'center',gap:8,cursor:'pointer'}}>
                <input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} /> Active (Show on website)
              </label>
            </div>
            <div className="modal-actions">
              <button className="admin-btn" onClick={() => setModal(false)}>Cancel</button>
              <button className="admin-btn admin-btn-gold" onClick={save} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
