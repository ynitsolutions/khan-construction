'use client';
import { useEffect, useState } from 'react';

interface Inquiry {
  id: number;
  name: string;
  phone: string;
  service: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export default function InquiriesAdmin() {
  const [items, setItems] = useState<Inquiry[]>([]);
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const load = () => fetch('/api/contact').then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const markRead = async (id: number) => {
    await fetch(`/api/contact/${id}`, { method: 'PUT' });
    load();
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, is_read: true } : null);
  };

  const del = async (id: number) => {
    if (!confirm('Delete this inquiry?')) return;
    await fetch(`/api/contact/${id}`, { method: 'DELETE' });
    if (selected?.id === id) setSelected(null);
    load();
  };

  const filtered = filter === 'unread' ? items.filter(i => !i.is_read) : items;
  const unreadCount = items.filter(i => !i.is_read).length;

  const formatDate = (d: string) => new Date(d).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  return (
    <div>
      <div className="admin-topbar">
        <h1>
          Inquiries
          {unreadCount > 0 && (
            <span style={{ marginLeft: 12, background: '#dc2626', color: 'white', fontSize: '0.75rem', padding: '2px 10px', borderRadius: 12, fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>
              {unreadCount} new
            </span>
          )}
        </h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className={`admin-btn ${filter === 'all' ? 'admin-btn-gold' : 'admin-btn-primary'}`} onClick={() => setFilter('all')}>All ({items.length})</button>
          <button className={`admin-btn ${filter === 'unread' ? 'admin-btn-gold' : 'admin-btn-primary'}`} onClick={() => setFilter('unread')}>Unread ({unreadCount})</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 1fr' : '1fr', gap: 24 }}>
        <div className="admin-card">
          <h2>Contact Submissions ({filtered.length})</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map(item => (
              <div
                key={item.id}
                onClick={() => { setSelected(item); if (!item.is_read) markRead(item.id); }}
                style={{
                  padding: '16px', borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s',
                  background: selected?.id === item.id ? 'rgba(201,162,39,0.08)' : item.is_read ? 'var(--gray)' : '#fff',
                  border: `2px solid ${selected?.id === item.id ? 'var(--gold)' : item.is_read ? '#e5e7eb' : 'var(--navy)'}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <strong style={{ color: 'var(--navy)', fontSize: '0.95rem' }}>{item.name}</strong>
                    {!item.is_read && <span className="badge badge-gold" style={{ marginLeft: 8, fontSize: '0.65rem' }}>NEW</span>}
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-lt)', marginTop: 2 }}>
                      <i className="fa fa-phone" style={{ marginRight: 4 }} />{item.phone}
                      {item.service && <> · <i className="fa fa-hammer" style={{ marginLeft: 4, marginRight: 4 }} />{item.service}</>}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-lt)', textAlign: 'right', flexShrink: 0, marginLeft: 12 }}>
                    {formatDate(item.created_at)}
                  </div>
                </div>
                {item.message && (
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-lt)', marginTop: 8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.message}
                  </p>
                )}
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-lt)' }}>
                <i className="fa fa-inbox" style={{ fontSize: '2.5rem', display: 'block', marginBottom: 12, color: 'var(--gold)' }} />
                <p>No {filter === 'unread' ? 'unread ' : ''}inquiries yet.</p>
              </div>
            )}
          </div>
        </div>

        {selected && (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingBottom: 12, borderBottom: '2px solid var(--gray)' }}>
              <h2 style={{ marginBottom: 0 }}>Inquiry Detail</h2>
              <button className="admin-btn admin-btn-sm" onClick={() => setSelected(null)}><i className="fa fa-times" /></button>
            </div>
            <div style={{ display: 'grid', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-lt)' }}>Name</label>
                  <p style={{ fontWeight: 600, color: 'var(--navy)', marginTop: 4 }}>{selected.name}</p>
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-lt)' }}>Phone</label>
                  <p style={{ fontWeight: 600, color: 'var(--navy)', marginTop: 4 }}>
                    <a href={`tel:${selected.phone}`} style={{ color: 'var(--navy)' }}>{selected.phone}</a>
                  </p>
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-lt)' }}>Service</label>
                  <p style={{ fontWeight: 600, color: 'var(--navy)', marginTop: 4 }}>{selected.service || '—'}</p>
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-lt)' }}>Date</label>
                  <p style={{ fontWeight: 600, color: 'var(--navy)', marginTop: 4 }}>{formatDate(selected.created_at)}</p>
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-lt)' }}>Message</label>
                <div style={{ background: 'var(--gray)', borderRadius: 8, padding: '12px 16px', marginTop: 8, lineHeight: 1.7, fontSize: '0.95rem' }}>
                  {selected.message || <em style={{ color: 'var(--text-lt)' }}>No message provided</em>}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href={`https://wa.me/${selected.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="admin-btn admin-btn-primary">
                  <i className="fab fa-whatsapp" /> WhatsApp
                </a>
                <a href={`tel:${selected.phone}`} className="admin-btn admin-btn-primary">
                  <i className="fa fa-phone" /> Call
                </a>
                {!selected.is_read && (
                  <button className="admin-btn admin-btn-gold" onClick={() => markRead(selected.id)}>
                    <i className="fa fa-check" /> Mark Read
                  </button>
                )}
                <button className="admin-btn admin-btn-danger" onClick={() => del(selected.id)}>
                  <i className="fa fa-trash" /> Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
