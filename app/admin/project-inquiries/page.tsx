'use client';
import { useEffect, useState } from 'react';

interface Inquiry {
  id: number; full_name: string; mobile: string; whatsapp: string;
  email: string; city: string; state: string; project_type: string;
  floors: string; budget_min: string; budget_max: string; package_pref: string;
  services_required: string; timeline: string; site_visit_date: string;
  site_visit_time: string; site_address: string; message: string;
  finish_level: string; is_read: boolean; created_at: string;
}

export default function ProjectInquiriesAdmin() {
  const [items, setItems] = useState<Inquiry[]>([]);
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const load = () => fetch('/api/project-inquiry').then(r => r.json()).then(data => { if (Array.isArray(data)) setItems(data); });
  useEffect(() => { load(); }, []);

  const markRead = async (id: number) => {
    await fetch(`/api/project-inquiry/${id}`, { method: 'PUT' });
    load();
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, is_read: true } : null);
  };

  const del = async (id: number) => {
    if (!confirm('Delete this inquiry?')) return;
    await fetch(`/api/project-inquiry/${id}`, { method: 'DELETE' });
    if (selected?.id === id) setSelected(null);
    load();
  };

  const filtered = filter === 'unread' ? items.filter(i => !i.is_read) : items;
  const unreadCount = items.filter(i => !i.is_read).length;

  const fmt = (d: string) => new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  return (
    <div>
      <div className="admin-topbar">
        <h1>
          Project Inquiries
          {unreadCount > 0 && <span style={{ marginLeft:12, background:'#dc2626', color:'white', fontSize:'0.75rem', padding:'2px 10px', borderRadius:12, fontFamily:'Inter,sans-serif', fontWeight:600 }}>{unreadCount} new</span>}
        </h1>
        <div style={{ display:'flex', gap:8 }}>
          <button className={`admin-btn ${filter === 'all' ? 'admin-btn-gold' : 'admin-btn-primary'}`} onClick={() => setFilter('all')}>All ({items.length})</button>
          <button className={`admin-btn ${filter === 'unread' ? 'admin-btn-gold' : 'admin-btn-primary'}`} onClick={() => setFilter('unread')}>Unread ({unreadCount})</button>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns: selected ? '1fr 1.2fr' : '1fr', gap:24 }}>
        <div className="admin-card">
          <h2>Project Requests ({filtered.length})</h2>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {filtered.map(item => (
              <div key={item.id}
                onClick={() => { setSelected(item); if (!item.is_read) markRead(item.id); }}
                style={{ padding:16, borderRadius:10, cursor:'pointer', transition:'all 0.2s', background: selected?.id === item.id ? 'rgba(201,162,39,0.08)' : item.is_read ? 'var(--gray)' : '#fff', border:`2px solid ${selected?.id === item.id ? 'var(--gold)' : item.is_read ? '#e5e7eb' : 'var(--navy)'}` }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                  <div>
                    <strong style={{ color:'var(--navy)', fontSize:'0.95rem' }}>{item.full_name}</strong>
                    {!item.is_read && <span className="badge badge-gold" style={{ marginLeft:8, fontSize:'0.65rem' }}>NEW</span>}
                    <div style={{ fontSize:'0.82rem', color:'var(--text-lt)', marginTop:2 }}>
                      <i className="fa fa-phone" style={{ marginRight:4 }} />{item.mobile}
                      {item.project_type && <> · <i className="fa fa-building" style={{ marginLeft:4, marginRight:4 }} />{item.project_type}</>}
                      {item.city && <> · {item.city}</>}
                    </div>
                    {item.budget_min && <div style={{ fontSize:'0.8rem', color:'var(--gold)', marginTop:3, fontWeight:600 }}>Budget: ₹{item.budget_min} – ₹{item.budget_max}</div>}
                  </div>
                  <div style={{ fontSize:'0.72rem', color:'var(--text-lt)', textAlign:'right', flexShrink:0, marginLeft:10 }}>{fmt(item.created_at)}</div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ textAlign:'center', padding:'40px 0', color:'var(--text-lt)' }}>
                <i className="fa fa-inbox" style={{ fontSize:'2.5rem', display:'block', marginBottom:12, color:'var(--gold)' }} />
                <p>No project inquiries yet.</p>
              </div>
            )}
          </div>
        </div>

        {selected && (
          <div className="admin-card" style={{ maxHeight:'80vh', overflowY:'auto' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20, paddingBottom:12, borderBottom:'2px solid var(--gray)', position:'sticky', top:0, background:'white', zIndex:1 }}>
              <h2 style={{ marginBottom:0 }}>Inquiry Detail</h2>
              <button className="admin-btn admin-btn-sm" onClick={() => setSelected(null)}><i className="fa fa-times" /></button>
            </div>

            {/* Quick Actions */}
            <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:20 }}>
              <a href={`https://wa.me/${(selected.whatsapp||selected.mobile).replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="admin-btn admin-btn-primary"><i className="fab fa-whatsapp" /> WhatsApp</a>
              <a href={`tel:${selected.mobile}`} className="admin-btn admin-btn-primary"><i className="fa fa-phone" /> Call</a>
              {!selected.is_read && <button className="admin-btn admin-btn-gold" onClick={() => markRead(selected.id)}><i className="fa fa-check" /> Mark Read</button>}
              <button className="admin-btn admin-btn-danger" onClick={() => del(selected.id)}><i className="fa fa-trash" /> Delete</button>
            </div>

            {/* Details Grid */}
            {[
              { label:'Full Name', value: selected.full_name },
              { label:'Mobile', value: selected.mobile },
              { label:'WhatsApp', value: selected.whatsapp },
              { label:'Email', value: selected.email },
              { label:'City / State', value: [selected.city, selected.state].filter(Boolean).join(', ') },
              { label:'Project Type', value: selected.project_type },
              { label:'Floors', value: selected.floors },
              { label:'Budget', value: selected.budget_min ? `₹${selected.budget_min} – ₹${selected.budget_max}` : '—' },
              { label:'Package', value: selected.package_pref },
              { label:'Finish Level', value: selected.finish_level },
              { label:'Timeline', value: selected.timeline },
              { label:'Site Visit', value: selected.site_visit_date ? `${selected.site_visit_date} at ${selected.site_visit_time}` : '—' },
            ].map(({ label, value }) => (
              <div key={label} style={{ display:'grid', gridTemplateColumns:'130px 1fr', gap:8, padding:'10px 0', borderBottom:'1px solid var(--gray)' }}>
                <span style={{ fontSize:'0.75rem', textTransform:'uppercase', letterSpacing:'0.08em', color:'var(--text-lt)', fontWeight:600 }}>{label}</span>
                <span style={{ fontWeight:500, color:'var(--navy)', fontSize:'0.9rem' }}>{value || '—'}</span>
              </div>
            ))}

            {selected.services_required && (
              <div style={{ padding:'10px 0', borderBottom:'1px solid var(--gray)' }}>
                <div style={{ fontSize:'0.75rem', textTransform:'uppercase', letterSpacing:'0.08em', color:'var(--text-lt)', fontWeight:600, marginBottom:8 }}>Services Required</div>
                <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                  {selected.services_required.split(',').map(s => s.trim()).filter(Boolean).map(s => (
                    <span key={s} className="badge badge-gold">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {selected.site_address && (
              <div style={{ padding:'10px 0', borderBottom:'1px solid var(--gray)' }}>
                <div style={{ fontSize:'0.75rem', textTransform:'uppercase', letterSpacing:'0.08em', color:'var(--text-lt)', fontWeight:600, marginBottom:6 }}>Site Address</div>
                <p style={{ fontSize:'0.9rem', color:'var(--text)', lineHeight:1.6 }}>{selected.site_address}</p>
              </div>
            )}

            {selected.message && (
              <div style={{ padding:'10px 0' }}>
                <div style={{ fontSize:'0.75rem', textTransform:'uppercase', letterSpacing:'0.08em', color:'var(--text-lt)', fontWeight:600, marginBottom:6 }}>Additional Requirements</div>
                <div style={{ background:'var(--gray)', borderRadius:8, padding:'12px 16px', fontSize:'0.9rem', lineHeight:1.7 }}>{selected.message}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
