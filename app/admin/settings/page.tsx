'use client';
import { useEffect, useState } from 'react';
import RichEditor from '@/components/admin/RichEditor';

export default function SettingsAdmin() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState('general');

  useEffect(() => {
    fetch('/api/settings').then(r => r.json()).then(setSettings);
  }, []);

  const set = (key: string, val: string) => setSettings(prev => ({ ...prev, [key]: val }));

  const save = async () => {
    setSaving(true);
    await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: 'fa fa-globe' },
    { id: 'contact', label: 'Contact', icon: 'fa fa-phone' },
    { id: 'about', label: 'About & Founder', icon: 'fa fa-user' },
    { id: 'stats', label: 'Statistics', icon: 'fa fa-chart-bar' },
    { id: 'social', label: 'Social Media', icon: 'fa fa-share-nodes' },
  ];

  return (
    <div>
      <div className="admin-topbar">
        <h1>Site Settings</h1>
        <button className="admin-btn admin-btn-gold" onClick={save} disabled={saving}>
          <i className={saving ? 'fa fa-spinner fa-spin' : 'fa fa-save'} />
          {saving ? 'Saving...' : saved ? '✓ Saved!' : 'Save All Settings'}
        </button>
      </div>

      {saved && (
        <div style={{ background: '#dcfce7', color: '#16a34a', padding: '12px 20px', borderRadius: 8, marginBottom: 20, fontWeight: 500 }}>
          ✅ Settings saved successfully! Changes will appear on the website.
        </div>
      )}

      {/* Tab Bar */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`admin-btn ${tab === t.id ? 'admin-btn-gold' : 'admin-btn-primary'}`}
          >
            <i className={t.icon} /> {t.label}
          </button>
        ))}
      </div>

      {/* GENERAL */}
      {tab === 'general' && (
        <div className="admin-card">
          <h2>Hero / General Settings</h2>
          <div className="admin-form-group">
            <label>Hero Badge Text</label>
            <input value={settings.hero_badge || ''} onChange={e => set('hero_badge', e.target.value)}
              placeholder="Quality Work · Strong Foundation · Better Tomorrow" />
          </div>
          <div className="admin-form-group">
            <label>Hero Title</label>
            <input value={settings.hero_title || ''} onChange={e => set('hero_title', e.target.value)} placeholder="KHAN CONSTRUCTION" />
          </div>
          <div className="admin-form-group">
            <label>Hero Tagline</label>
            <input value={settings.hero_tagline || ''} onChange={e => set('hero_tagline', e.target.value)} placeholder="Your Dream, Our Responsibility" />
          </div>
        </div>
      )}

      {/* CONTACT */}
      {tab === 'contact' && (
        <div className="admin-card">
          <h2>Contact Information</h2>
          <div className="admin-form-row">
            <div className="admin-form-group">
              <label>Phone 1</label>
              <input value={settings.phone1 || ''} onChange={e => set('phone1', e.target.value)} placeholder="72758 71303" />
            </div>
            <div className="admin-form-group">
              <label>Phone 2</label>
              <input value={settings.phone2 || ''} onChange={e => set('phone2', e.target.value)} placeholder="81275 17561" />
            </div>
          </div>
          <div className="admin-form-row">
            <div className="admin-form-group">
              <label>Email</label>
              <input type="email" value={settings.email || ''} onChange={e => set('email', e.target.value)} placeholder="info@khanconstruction.in" />
            </div>
            <div className="admin-form-group">
              <label>WhatsApp Number (with country code, no +)</label>
              <input value={settings.whatsapp || ''} onChange={e => set('whatsapp', e.target.value)} placeholder="917275871303" />
            </div>
          </div>
          <div className="admin-form-group">
            <label>Address</label>
            <input value={settings.address || ''} onChange={e => set('address', e.target.value)} placeholder="Uttar Pradesh, India" />
          </div>
        </div>
      )}

      {/* ABOUT & FOUNDER */}
      {tab === 'about' && (
        <div className="admin-card">
          <h2>About & Founder Section</h2>
          <RichEditor label="About Text" value={settings.about_text || ''} onChange={v => set('about_text', v)} />
          <RichEditor label="Mission Text" value={settings.mission_text || ''} onChange={v => set('mission_text', v)} minHeight={120} />
          <RichEditor label="Vision Text" value={settings.vision_text || ''} onChange={v => set('vision_text', v)} minHeight={120} />
          <div className="admin-form-row">
            <div className="admin-form-group">
              <label>Founder Name</label>
              <input value={settings.founder_name || ''} onChange={e => set('founder_name', e.target.value)} placeholder="Mohammad Khan" />
            </div>
            <div className="admin-form-group">
              <label>Founder Title</label>
              <input value={settings.founder_title || ''} onChange={e => set('founder_title', e.target.value)} placeholder="Founder & Director, Khan Construction" />
            </div>
          </div>
          <RichEditor label="Founder Quote" value={settings.founder_quote || ''} onChange={v => set('founder_quote', v)} minHeight={120} />
        </div>
      )}

      {/* STATS */}
      {tab === 'stats' && (
        <div className="admin-card">
          <h2>Statistics Counter</h2>
          <div className="admin-form-row">
            <div className="admin-form-group">
              <label>Projects Completed</label>
              <input type="number" value={settings.stats_projects || ''} onChange={e => set('stats_projects', e.target.value)} placeholder="250" />
            </div>
            <div className="admin-form-group">
              <label>Years Experience</label>
              <input type="number" value={settings.stats_years || ''} onChange={e => set('stats_years', e.target.value)} placeholder="10" />
            </div>
          </div>
          <div className="admin-form-row">
            <div className="admin-form-group">
              <label>Client Satisfaction (%)</label>
              <input type="number" value={settings.stats_satisfaction || ''} onChange={e => set('stats_satisfaction', e.target.value)} placeholder="100" />
            </div>
            <div className="admin-form-group">
              <label>Team Members</label>
              <input type="number" value={settings.stats_team || ''} onChange={e => set('stats_team', e.target.value)} placeholder="50" />
            </div>
          </div>
        </div>
      )}

      {/* SOCIAL */}
      {tab === 'social' && (
        <div className="admin-card">
          <h2>Social Media Links</h2>
          <div className="admin-form-group">
            <label><i className="fab fa-facebook" style={{ color: '#1877f2', marginRight: 6 }} /> Facebook URL</label>
            <input value={settings.facebook_url || ''} onChange={e => set('facebook_url', e.target.value)} placeholder="https://facebook.com/..." />
          </div>
          <div className="admin-form-group">
            <label><i className="fab fa-instagram" style={{ color: '#e4405f', marginRight: 6 }} /> Instagram URL</label>
            <input value={settings.instagram_url || ''} onChange={e => set('instagram_url', e.target.value)} placeholder="https://instagram.com/..." />
          </div>
          <div className="admin-form-group">
            <label><i className="fab fa-youtube" style={{ color: '#ff0000', marginRight: 6 }} /> YouTube URL</label>
            <input value={settings.youtube_url || ''} onChange={e => set('youtube_url', e.target.value)} placeholder="https://youtube.com/..." />
          </div>
        </div>
      )}

      <div style={{ marginTop: 24, textAlign: 'right' }}>
        <button className="admin-btn admin-btn-gold" onClick={save} disabled={saving} style={{ padding: '14px 40px', fontSize: '1rem' }}>
          <i className={saving ? 'fa fa-spinner fa-spin' : 'fa fa-save'} />
          {saving ? ' Saving...' : saved ? ' ✓ Saved!' : ' Save All Settings'}
        </button>
      </div>
    </div>
  );
}
