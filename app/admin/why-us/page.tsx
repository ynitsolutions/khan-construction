'use client';
import { useEffect, useState } from 'react';
import RichEditor from '@/components/admin/RichEditor';

interface WhyUs { id?:number; title:string; description:string; icon:string; sort_order:number; is_active:boolean; }
const empty: WhyUs = { title:'', description:'', icon:'fa fa-medal', sort_order:0, is_active:true };
const iconOptions = ['fa fa-medal','fa fa-users','fa fa-clock','fa fa-handshake','fa fa-shield-halved','fa fa-indian-rupee-sign','fa fa-star','fa fa-thumbs-up','fa fa-check-circle','fa fa-award'];

export default function WhyUsAdmin() {
  const [items, setItems] = useState<WhyUs[]>([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<WhyUs|null>(null);
  const [form, setForm] = useState<WhyUs>(empty);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/why-us').then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(empty); setModal(true); };
  const openEdit = (w: WhyUs) => { setEditing(w); setForm(w); setModal(true); };

  const save = async () => {
    setSaving(true);
    const url = editing?.id ? `/api/why-us/${editing.id}` : '/api/why-us';
    const method = editing?.id ? 'PUT' : 'POST';
    await fetch(url, { method, headers:{'Content-Type':'application/json'}, body:JSON.stringify(form) });
    setSaving(false); setModal(false); load();
  };

  const del = async (id:number) => {
    if (!confirm('Delete?')) return;
    await fetch(`/api/why-us/${id}`, { method:'DELETE' }); load();
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1>Why Us Features</h1>
        <button className="admin-btn admin-btn-gold" onClick={openNew}><i className="fa fa-plus" /> Add Feature</button>
      </div>
      <div className="admin-card">
        <h2>Why Choose Us ({items.length})</h2>
        <table className="admin-table">
          <thead><tr><th>Icon</th><th>Title</th><th>Sort</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {items.map(w => (
              <tr key={w.id}>
                <td><i className={w.icon} style={{fontSize:'1.3rem',color:'var(--gold)'}} /></td>
                <td><strong>{w.title}</strong></td>
                <td>{w.sort_order}</td>
                <td><span className={`badge ${w.is_active?'badge-green':'badge-red'}`}>{w.is_active?'Active':'Hidden'}</span></td>
                <td style={{display:'flex',gap:8}}>
                  <button className="admin-btn admin-btn-primary admin-btn-sm" onClick={() => openEdit(w)}><i className="fa fa-edit" /></button>
                  <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => del(w.id!)}><i className="fa fa-trash" /></button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={5} style={{textAlign:'center',padding:40,color:'var(--text-lt)'}}>No items yet.</td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <h3>{editing ? 'Edit Feature' : 'Add Feature'}</h3>
            <div className="admin-form-group">
              <label>Title *</label>
              <input value={form.title} onChange={e => setForm({...form, title:e.target.value})} placeholder="e.g. Quality Material" />
            </div>
            <div className="admin-form-group">
              <label>Icon (Font Awesome class)</label>
              <select value={form.icon} onChange={e => setForm({...form, icon:e.target.value})}>
                {iconOptions.map(ic => (
                  <option key={ic} value={ic}>{ic}</option>
                ))}
              </select>
              <div style={{marginTop:8, display:'flex', alignItems:'center', gap:8, color:'var(--text-lt)', fontSize:'0.85rem'}}>
                Preview: <i className={form.icon} style={{color:'var(--gold)', fontSize:'1.2rem'}} />
              </div>
            </div>
            <RichEditor label="Description" value={form.description} onChange={v => setForm({...form, description:v})} minHeight={100} />
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Sort Order</label>
                <input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order:parseInt(e.target.value)})} />
              </div>
              <div className="admin-form-group" style={{paddingTop:24}}>
                <label style={{display:'flex',alignItems:'center',gap:8,cursor:'pointer'}}>
                  <input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active:e.target.checked})} /> Active (Visible)
                </label>
              </div>
            </div>
            <div className="modal-actions">
              <button className="admin-btn" onClick={() => setModal(false)}>Cancel</button>
              <button className="admin-btn admin-btn-gold" onClick={save} disabled={saving}>{saving?'Saving...':'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
