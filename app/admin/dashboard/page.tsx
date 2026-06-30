'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  const [stats, setStats] = useState({ projects: 0, services: 0, testimonials: 0, inquiries: 0, unread: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [p, s, t, c] = await Promise.all([
          fetch('/api/projects').then(r => r.json()),
          fetch('/api/services').then(r => r.json()),
          fetch('/api/testimonials').then(r => r.json()),
          fetch('/api/contact').then(r => r.json()),
        ]);
        setStats({
          projects: Array.isArray(p) ? p.length : 0,
          services: Array.isArray(s) ? s.length : 0,
          testimonials: Array.isArray(t) ? t.length : 0,
          inquiries: Array.isArray(c) ? c.length : 0,
          unread: Array.isArray(c) ? c.filter((i: {is_read:boolean}) => !i.is_read).length : 0,
        });
      } catch {}
    };
    fetchStats();
  }, []);

  const cards = [
    { icon: 'fa fa-building', label: 'Projects', value: stats.projects, href: '/admin/projects', color: '#0A1931' },
    { icon: 'fa fa-hammer', label: 'Services', value: stats.services, href: '/admin/services', color: '#C9A227' },
    { icon: 'fa fa-star', label: 'Testimonials', value: stats.testimonials, href: '/admin/testimonials', color: '#16a34a' },
    { icon: 'fa fa-envelope', label: 'Total Inquiries', value: stats.inquiries, href: '/admin/inquiries', color: '#7c3aed' },
    { icon: 'fa fa-bell', label: 'Unread Inquiries', value: stats.unread, href: '/admin/inquiries', color: '#dc2626' },
  ];

  const quickLinks = [
    { href: '/admin/projects', icon: 'fa fa-plus', label: 'Add Project' },
    { href: '/admin/services', icon: 'fa fa-plus', label: 'Add Service' },
    { href: '/admin/testimonials', icon: 'fa fa-plus', label: 'Add Testimonial' },
    { href: '/admin/gallery', icon: 'fa fa-images', label: 'Manage Gallery' },
    { href: '/admin/settings', icon: 'fa fa-gear', label: 'Site Settings' },
    { href: '/admin/inquiries', icon: 'fa fa-envelope', label: 'View Inquiries' },
  ];

  return (
    <div>
      <div className="admin-topbar">
        <h1>Dashboard</h1>
        <span style={{fontSize:'0.85rem', color:'var(--text-lt)'}}>Welcome back!</span>
      </div>

      <div className="stat-cards">
        {cards.map((c) => (
          <Link href={c.href} key={c.label} style={{textDecoration:'none'}}>
            <div className="stat-card" style={{borderLeftColor: c.color, cursor:'pointer', transition:'transform 0.2s'}}
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-3px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <i className={c.icon} style={{color: c.color, fontSize:'1.5rem', marginBottom:8, display:'block'}} />
              <div className="number">{c.value}</div>
              <div className="title">{c.label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="admin-card">
        <h2>Quick Actions</h2>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(160px, 1fr))', gap:12}}>
          {quickLinks.map((q) => (
            <Link key={q.label} href={q.href}>
              <button className="admin-btn admin-btn-primary" style={{width:'100%', justifyContent:'center', padding:'12px 16px', gap:8}}>
                <i className={q.icon} /> {q.label}
              </button>
            </Link>
          ))}
        </div>
      </div>

      <div className="admin-card">
        <h2>About This Panel</h2>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20}}>
          <div>
            <h4 style={{color:'var(--navy)', marginBottom:8, fontFamily:'Oswald, sans-serif'}}>Public Website</h4>
            <p style={{fontSize:'0.9rem', color:'var(--text-lt)', lineHeight:1.7}}>
              Visitors can see all pages but cannot make any changes. All content is dynamically loaded from the database.
            </p>
          </div>
          <div>
            <h4 style={{color:'var(--navy)', marginBottom:8, fontFamily:'Oswald, sans-serif'}}>Admin Panel</h4>
            <p style={{fontSize:'0.9rem', color:'var(--text-lt)', lineHeight:1.7}}>
              Full control over all content including projects, services, testimonials, site settings, images and inquiries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
