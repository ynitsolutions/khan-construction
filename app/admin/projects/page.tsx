'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import ImageUpload from '@/components/admin/ImageUpload';
import RichEditor from '@/components/admin/RichEditor';

interface Project {
  id?: number;
  title: string;
  description: string;
  category: string;
  location: string;
  year: number;
  image_url: string;
  image_public_id: string;
  is_featured: boolean;
  is_large: boolean;
  sort_order: number;
  is_active: boolean;
}

const empty: Project = { title:'', description:'', category:'Residential', location:'', year: new Date().getFullYear(), image_url:'', image_public_id:'', is_featured:false, is_large:false, sort_order:0, is_active:true };

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<Project>(empty);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/projects').then(r => r.json()).then(setProjects);
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(empty); setModal(true); };
  const openEdit = (p: Project) => { setEditing(p); setForm(p); setModal(true); };

  const save = async () => {
    setSaving(true);
    try {
      const url = editing?.id ? `/api/projects/${editing.id}` : '/api/projects';
      const method = editing?.id ? 'PUT' : 'POST';
      await fetch(url, { method, headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) });
      setModal(false); load();
    } finally { setSaving(false); }
  };

  const del = async (id: number) => {
    if (!confirm('Delete this project?')) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1>Projects</h1>
        <button className="admin-btn admin-btn-gold" onClick={openNew}><i className="fa fa-plus" /> Add Project</button>
      </div>

      <div className="admin-card">
        <h2>All Projects ({projects.length})</h2>
        <div style={{overflowX:'auto'}}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th><th>Title</th><th>Category</th><th>Location</th><th>Year</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.id}>
                  <td>
                    {p.image_url ? (
                      <Image src={p.image_url} alt={p.title} width={64} height={48} style={{borderRadius:6, objectFit:'cover'}} />
                    ) : (
                      <div style={{width:64, height:48, background:'var(--gray)', borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center'}}>
                        <i className="fa fa-image" style={{color:'var(--text-lt)'}} />
                      </div>
                    )}
                  </td>
                  <td><strong>{p.title}</strong>{p.is_featured && <span className="badge badge-gold" style={{marginLeft:8}}>Featured</span>}</td>
                  <td>{p.category}</td>
                  <td>{p.location}</td>
                  <td>{p.year}</td>
                  <td><span className={`badge ${p.is_active ? 'badge-green' : 'badge-red'}`}>{p.is_active ? 'Active' : 'Hidden'}</span></td>
                  <td style={{display:'flex', gap:8}}>
                    <button className="admin-btn admin-btn-primary admin-btn-sm" onClick={() => openEdit(p)}><i className="fa fa-edit" /> Edit</button>
                    <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => del(p.id!)}><i className="fa fa-trash" /></button>
                  </td>
                </tr>
              ))}
              {projects.length === 0 && <tr><td colSpan={7} style={{textAlign:'center', padding:'40px', color:'var(--text-lt)'}}>No projects yet. Add your first project!</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="modal-backdrop">
          <div className="modal-box" style={{maxWidth:700}}>
            <h3>{editing ? 'Edit Project' : 'Add New Project'}</h3>
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Title *</label>
                <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Project title" />
              </div>
              <div className="admin-form-group">
                <label>Category</label>
                <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                  <option>Residential</option><option>Commercial</option><option>Industrial</option><option>Renovation</option>
                </select>
              </div>
            </div>
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Location</label>
                <input value={form.location} onChange={e => setForm({...form, location: e.target.value})} placeholder="City, State" />
              </div>
              <div className="admin-form-group">
                <label>Year</label>
                <input type="number" value={form.year} onChange={e => setForm({...form, year: parseInt(e.target.value)})} />
              </div>
            </div>
            <RichEditor label="Description" value={form.description} onChange={v => setForm({...form, description: v})} />
            <ImageUpload
              label="Project Image"
              currentUrl={form.image_url}
              folder="khan-projects"
              onUploaded={(url, publicId) => setForm({...form, image_url: url, image_public_id: publicId})}
            />
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Sort Order</label>
                <input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order: parseInt(e.target.value)})} />
              </div>
              <div className="admin-form-group" style={{display:'flex', flexDirection:'column', gap:12, paddingTop:8}}>
                <label style={{display:'flex', alignItems:'center', gap:8, cursor:'pointer'}}>
                  <input type="checkbox" checked={form.is_featured} onChange={e => setForm({...form, is_featured: e.target.checked})} /> Featured Project
                </label>
                <label style={{display:'flex', alignItems:'center', gap:8, cursor:'pointer'}}>
                  <input type="checkbox" checked={form.is_large} onChange={e => setForm({...form, is_large: e.target.checked})} /> Large Card (2x size)
                </label>
                <label style={{display:'flex', alignItems:'center', gap:8, cursor:'pointer'}}>
                  <input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} /> Active (Visible)
                </label>
              </div>
            </div>
            <div className="modal-actions">
              <button className="admin-btn" onClick={() => setModal(false)}>Cancel</button>
              <button className="admin-btn admin-btn-gold" onClick={save} disabled={saving}>
                {saving ? 'Saving...' : 'Save Project'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
