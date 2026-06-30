'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import ImageUpload from '@/components/admin/ImageUpload';

interface GalleryItem { id?:number; title:string; image_url:string; image_public_id:string; category:string; sort_order:number; is_active:boolean; }
const empty: GalleryItem = { title:'', image_url:'', image_public_id:'', category:'General', sort_order:0, is_active:true };

export default function GalleryAdmin() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState<GalleryItem>(empty);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/gallery').then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(empty); setModal(true); };

  const save = async () => {
    if (!form.image_url) { alert('Please upload an image first.'); return; }
    setSaving(true);
    await fetch('/api/gallery', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form) });
    setSaving(false); setModal(false); load();
  };

  const del = async (id:number) => {
    if (!confirm('Delete this image?')) return;
    await fetch(`/api/gallery/${id}`, { method:'DELETE' }); load();
  };

  const categories = ['General','Residential','Commercial','Renovation','Interior'];

  return (
    <div>
      <div className="admin-topbar">
        <h1>Gallery</h1>
        <button className="admin-btn admin-btn-gold" onClick={openNew}><i className="fa fa-plus" /> Upload Image</button>
      </div>

      <div className="admin-card">
        <h2>Gallery Images ({items.length})</h2>
        {items.length > 0 ? (
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(180px, 1fr))', gap:16}}>
            {items.map(item => (
              <div key={item.id} style={{position:'relative', borderRadius:10, overflow:'hidden', boxShadow:'0 2px 8px rgba(0,0,0,0.1)', background:'var(--gray)'}}>
                {item.image_url ? (
                  <Image src={item.image_url} alt={item.title||'Gallery'} width={180} height={140} style={{width:'100%',height:140,objectFit:'cover'}} />
                ) : (
                  <div style={{height:140, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-lt)'}}>
                    <i className="fa fa-image" style={{fontSize:'2rem'}} />
                  </div>
                )}
                <div style={{padding:'8px 12px', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                  <div>
                    <div style={{fontSize:'0.8rem', fontWeight:600, color:'var(--navy)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', maxWidth:100}}>{item.title||'Untitled'}</div>
                    <div style={{fontSize:'0.7rem', color:'var(--text-lt)'}}>{item.category}</div>
                  </div>
                  <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => del(item.id!)}><i className="fa fa-trash" /></button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{textAlign:'center', padding:'60px 0', color:'var(--text-lt)'}}>
            <i className="fa fa-images" style={{fontSize:'3rem', display:'block', marginBottom:12, color:'var(--gold)'}} />
            <p>No images yet. Upload your first photo!</p>
          </div>
        )}
      </div>

      {modal && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <h3>Upload Gallery Image</h3>
            <ImageUpload
              label="Select Image (High Quality)"
              folder="khan-gallery"
              onUploaded={(url, pid) => setForm({...form, image_url:url, image_public_id:pid})}
            />
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Title (optional)</label>
                <input value={form.title} onChange={e => setForm({...form, title:e.target.value})} placeholder="Image title" />
              </div>
              <div className="admin-form-group">
                <label>Category</label>
                <select value={form.category} onChange={e => setForm({...form, category:e.target.value})}>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="admin-form-group">
              <label>Sort Order</label>
              <input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order:parseInt(e.target.value)})} />
            </div>
            <div className="modal-actions">
              <button className="admin-btn" onClick={() => setModal(false)}>Cancel</button>
              <button className="admin-btn admin-btn-gold" onClick={save} disabled={saving || !form.image_url}>
                {saving ? 'Saving...' : 'Save Image'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
