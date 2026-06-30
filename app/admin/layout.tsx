'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const navItems = [
  { href: '/admin/dashboard', icon: 'fa fa-gauge', label: 'Dashboard' },
  { href: '/admin/settings', icon: 'fa fa-gear', label: 'Site Settings' },
  { section: 'Content' },
  { href: '/admin/projects', icon: 'fa fa-building', label: 'Projects' },
  { href: '/admin/services', icon: 'fa fa-hammer', label: 'Services' },
  { href: '/admin/testimonials', icon: 'fa fa-star', label: 'Testimonials' },
  { href: '/admin/why-us', icon: 'fa fa-medal', label: 'Why Us' },
  { href: '/admin/process', icon: 'fa fa-list-ol', label: 'Process Steps' },
  { href: '/admin/gallery', icon: 'fa fa-images', label: 'Gallery' },
  { section: 'Leads' },
  { href: '/admin/inquiries', icon: 'fa fa-envelope', label: 'Inquiries' },
  { href: '/admin/project-inquiries', icon: 'fa fa-drafting-compass', label: 'Project Requests' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<string>('Admin');

  if (pathname === '/admin/login') return <>{children}</>;

  useEffect(() => {
    fetch('/api/auth/session').then(r => {
      if (!r.ok) router.push('/admin/login');
      else r.json().then(d => d.user?.username && setUser(d.user.username));
    });
  }, []);// eslint-disable-line

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <div className="admin-layout">
      {sidebarOpen && <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.4)',zIndex:99}} onClick={() => setSidebarOpen(false)} />}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <div style={{display:'flex', alignItems:'center', gap:10}}>
            <Image src="/assets/images/logo-icon.svg" alt="Logo" width={36} height={36} />
            <div>
              <div className="admin-sidebar-logo">KHAN</div>
              <div className="admin-sidebar-sub">Admin Panel</div>
            </div>
          </div>
        </div>
        <nav className="admin-nav">
          {navItems.map((item, i) => {
            if ('section' in item) return <div key={i} className="admin-nav-section">{item.section}</div>;
            return (
              <Link
                key={item.href}
                href={item.href!}
                className={`admin-nav-item ${pathname === item.href ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <i className={item.icon} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div style={{padding:'16px 20px', borderTop:'1px solid rgba(255,255,255,0.1)'}}>
          <div style={{fontSize:'0.8rem', color:'rgba(255,255,255,0.5)', marginBottom:8}}>
            Logged in as <strong style={{color:'var(--gold)'}}>{user}</strong>
          </div>
          <button onClick={handleLogout} className="admin-btn admin-btn-danger" style={{width:'100%', justifyContent:'center'}}>
            <i className="fa fa-sign-out-alt" /> Logout
          </button>
        </div>
      </aside>

      <div className="admin-content">
        <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:8}}>
          <button
            onClick={() => setSidebarOpen(true)}
            style={{display:'none', background:'var(--navy)', border:'none', color:'white', width:40, height:40, borderRadius:8, cursor:'pointer', fontSize:'1rem'}}
            className="sidebar-toggle"
          >
            <i className="fa fa-bars" />
          </button>
          <Link href="/" target="_blank" style={{marginLeft:'auto', color:'var(--gold)', fontSize:'0.85rem', display:'flex', alignItems:'center', gap:6}}>
            <i className="fa fa-external-link-alt" /> View Website
          </Link>
        </div>
        {children}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .sidebar-toggle { display: flex !important; align-items: center; justify-content: center; }
        }
      `}</style>
    </div>
  );
}
