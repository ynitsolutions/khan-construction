'use client';
import { useEffect, useState } from 'react';
import RichEditor from '@/components/admin/RichEditor';

interface Step { id?:number; step_number:string; title:string; description:string; icon:string; sort_order:number; is_active:boolean; }
const empty: Step = { step_number:'01', title:'', description:'', icon:'fa fa-circle', sort_order:0, is_active:true };
const iconOptions = ['fa fa-drafting-compass','fa fa-cube','fa fa-layer-group','fa fa-hard-hat','fa fa-paint-roller','fa fa-key','fa fa-hammer','fa fa-check','fa fa-star','fa fa-building'];

export default function ProcessAdmin() {
  const [items, setItems] = useState<Step[]>([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Step|null>(null);
  const [form, setForm] = useState<Step>(empty);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/process').then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm({...empty, step_number:`0${items.length+1}`}); setModal(true); };
  const openEdit = (s: Step) => { setEditing(s); setForm(s); setModal(true); };

  const save = async () => {
    setSaving(true);
    const url = editing?.id ? `/api/process/${editing.id}` : '/api/process';
    const method = editing?.id ? 'PUT' : 'POST';
    await fetch(url, { method, headers:{'Content-Type':'application/json'}, body:JSON.stringify(form) });
    setSaving(false); setModal(false); load();
  };

  const del = async (id:number) => {
    if (!confirm('Delete this step?')) return;
    await fetch(`/api/process/${id}`, { method:'DELETE' }); load();
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1>Process Steps</h1>
        <button className="admin-btn admin-btn-gold" onClick={openNew}><i className="fa fa-plus" /> Add Step</button>
      </div>
      <div className="admin-card">
        <h2>Construction Process ({items.length} steps)</h2>
        <table className="admin-table">
          <thead><tr><th>Step</th><th>Icon</th><th>Title</th><th>Sort</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {items.map(s => (
              <tr key={s.id}>
                <td><strong style={{color:'var(--gold)',fontFamily:'Oswald,sans-serif',fontSize:'1.1rem'}}>{s.step_number}</strong></td>
                <td><i className={s.icon} style={{fontSize:'1.1rem',color:'var(--gold)'}} /></td>
                <td><strong>{s.title}</strong></td>
                <td>{s.sort_order}</td>
                <td><span className={`badge ${s.is_active?'badge-green':'badge-red'}`}>{s.is_active?'Active':'Hidden'}</span></td>
                <td style={{display:'flex',gap:8}}>
                  <button className="admin-btn admin-btn-primary admin-btn-sm" onClick={() => openEdit(s)}><i className="fa fa-edit" /></button>
                  <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => del(s.id!)}><i className="fa fa-trash" /></button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={6} style={{textAlign:'center',padding:40,color:'var(--text-lt)'}}>No steps yet.</td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <h3>{editing ? 'Edit Step' : 'Add Step'}</h3>
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Step Number</label>
                <input value={form.step_number} onChange={e => setForm({...form, step_number:e.target.value})} placeholder="01" />
              </div>
              <div className="admin-form-group">
                <label>Icon Class</label>
                <select value={form.icon} onChange={e => setForm({...form, icon:e.target.value})}>
                  {iconOptions.map(ic => <option key={ic} value={ic}>{ic}</option>)}
                </select>
              </div>
            </div>
            <div className="admin-form-group">
              <label>Title *</label>
              <input value={form.title} onChange={e => setForm({...form, title:e.target.value})} placeholder="Step title" />
            </div>
            <RichEditor label="Description" value={form.description} onChange={v => setForm({...form, description:v})} minHeight={100} />
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Sort Order</label>
                <input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order:parseInt(e.target.value)})} />
              </div>
              <div className="admin-form-group" style={{paddingTop:24}}>
                <label style={{display:'flex',alignItems:'center',gap:8,cursor:'pointer'}}>
                  <input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active:e.target.checked})} /> Active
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
