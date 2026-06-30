'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import ImageUpload from '@/components/admin/ImageUpload';
import RichEditor from '@/components/admin/RichEditor';

interface Service { id?:number; title:string; description:string; icon:string; image_url:string; image_public_id:string; is_featured:boolean; sort_order:number; is_active:boolean; }
const empty: Service = { title:'', description:'', icon:'fa fa-building', image_url:'', image_public_id:'', is_featured:false, sort_order:0, is_active:true };

const iconOptions = ['fa fa-building','fa fa-house','fa fa-city','fa fa-tools','fa fa-clipboard-check','fa fa-paint-roller','fa fa-hard-hat','fa fa-layer-group','fa fa-drafting-compass'];

export default function ServicesAdmin() {
  const [services, setServices] = useState<Service[]>([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState<Service>(empty);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/services').then(r => r.json()).then(setServices);
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(empty); setModal(true); };
  const openEdit = (s: Service) => { setEditing(s); setForm(s); setModal(true); };

  const save = async () => {
    setSaving(true);
    const url = editing?.id ? `/api/services/${editing.id}` : '/api/services';
    const method = editing?.id ? 'PUT' : 'POST';
    await fetch(url, { method, headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) });
    setSaving(false); setModal(false); load();
  };

  const del = async (id: number) => {
    if (!confirm('Delete this service?')) return;
    await fetch(`/api/services/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1>Services</h1>
        <button className="admin-btn admin-btn-gold" onClick={openNew}><i className="fa fa-plus" /> Add Service</button>
      </div>
      <div className="admin-card">
        <h2>All Services ({services.length})</h2>
        <table className="admin-table">
          <thead><tr><th>Icon</th><th>Title</th><th>Featured</th><th>Sort</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {services.map(s => (
              <tr key={s.id}>
                <td><i className={s.icon} style={{fontSize:'1.3rem', color:'var(--gold)'}} /></td>
                <td><strong>{s.title}</strong></td>
                <td>{s.is_featured ? <span className="badge badge-gold">Yes</span> : '—'}</td>
                <td>{s.sort_order}</td>
                <td><span className={`badge ${s.is_active ? 'badge-green' : 'badge-red'}`}>{s.is_active ? 'Active' : 'Hidden'}</span></td>
                <td style={{display:'flex', gap:8}}>
                  <button className="admin-btn admin-btn-primary admin-btn-sm" onClick={() => openEdit(s)}><i className="fa fa-edit" /> Edit</button>
                  <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => del(s.id!)}><i className="fa fa-trash" /></button>
                </td>
              </tr>
            ))}
            {services.length === 0 && <tr><td colSpan={6} style={{textAlign:'center',padding:'40px',color:'var(--text-lt)'}}>No services yet.</td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-backdrop">
          <div className="modal-box" style={{maxWidth:650}}>
            <h3>{editing ? 'Edit Service' : 'Add Service'}</h3>
            <div className="admin-form-group">
              <label>Title *</label>
              <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Service name" />
            </div>
            <div className="admin-form-group">
              <label>Icon Class (Font Awesome)</label>
              <select value={form.icon} onChange={e => setForm({...form, icon: e.target.value})}>
                {iconOptions.map(ic => <option key={ic} value={ic}>{ic}</option>)}
              </select>
            </div>
            <RichEditor label="Description" value={form.description} onChange={v => setForm({...form, description: v})} />
            <ImageUpload label="Service Image" currentUrl={form.image_url} folder="khan-services"
              onUploaded={(url, pid) => setForm({...form, image_url: url, image_public_id: pid})} />
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Sort Order</label>
                <input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order: parseInt(e.target.value)})} />
              </div>
              <div className="admin-form-group" style={{display:'flex',flexDirection:'column',gap:12,paddingTop:8}}>
                <label style={{display:'flex',alignItems:'center',gap:8,cursor:'pointer'}}>
                  <input type="checkbox" checked={form.is_featured} onChange={e => setForm({...form, is_featured: e.target.checked})} /> Most Popular
                </label>
                <label style={{display:'flex',alignItems:'center',gap:8,cursor:'pointer'}}>
                  <input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} /> Active (Visible)
                </label>
              </div>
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
