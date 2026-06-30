'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/about', label: 'About Us', icon: '🏢' },
  { href: '/services', label: 'Services', icon: '🔨' },
  { href: '/projects', label: 'Projects', icon: '🏗️' },
  { href: '/why-us', label: 'Why Us', icon: '⭐' },
  { href: '/contact', label: 'Contact Us', icon: '📞' },
  { href: '/start-project', label: 'Start Project', icon: '🏗️' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <nav style={{
        position: 'sticky', top: 0, left: 0, right: 0, zIndex: 1000,
        background: 'rgba(10,25,49,0.98)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(201,162,39,0.2)',
        width: '100%',
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto', padding: '0 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: 76,
        }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
            <Image src="/assets/images/logo-icon.svg" alt="Khan Construction" width={44} height={44} />
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.5rem', fontWeight: 700, color: '#C9A227', letterSpacing: '0.08em' }}>KHAN</span>
              <span style={{ fontFamily: 'Oswald, sans-serif', fontSize: '0.65rem', color: 'rgba(255,255,255,0.8)', letterSpacing: '0.22em', textTransform: 'uppercase' }}>CONSTRUCTION</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <ul style={{ display: 'flex', alignItems: 'center', gap: 8, listStyle: 'none', margin: 0, padding: 0 }} className="desktop-nav">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} style={{
                  fontFamily: 'Oswald, sans-serif', fontSize: '0.9rem', fontWeight: 500,
                  color: pathname === link.href ? '#C9A227' : 'rgba(255,255,255,0.85)',
                  letterSpacing: '0.06em', textTransform: 'uppercase',
                  padding: '8px 14px', borderRadius: 4, textDecoration: 'none',
                  borderBottom: pathname === link.href ? '2px solid #C9A227' : '2px solid transparent',
                  transition: 'all 0.3s',
                }}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="hamburger-btn"
            aria-label="Menu"
            style={{
              display: 'none', flexDirection: 'column', justifyContent: 'center',
              alignItems: 'center', gap: 5, background: 'none', border: 'none',
              cursor: 'pointer', padding: 8, zIndex: 1001, position: 'relative',
            }}
          >
            <span style={{
              display: 'block', width: 28, height: 2.5, background: '#C9A227',
              borderRadius: 2, transition: 'all 0.35s',
              transform: open ? 'translateY(7.5px) rotate(45deg)' : 'none',
            }} />
            <span style={{
              display: 'block', width: 28, height: 2.5, background: 'white',
              borderRadius: 2, transition: 'all 0.35s',
              opacity: open ? 0 : 1, transform: open ? 'scaleX(0)' : 'scaleX(1)',
            }} />
            <span style={{
              display: 'block', width: 28, height: 2.5, background: '#C9A227',
              borderRadius: 2, transition: 'all 0.35s',
              transform: open ? 'translateY(-7.5px) rotate(-45deg)' : 'none',
            }} />
          </button>
        </div>
      </nav>

      {/* FULLSCREEN MOBILE MENU */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 999,
        background: 'rgba(6,16,32,0.98)',
        display: 'flex', flexDirection: 'column',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)',
        overflowY: 'auto',
      }}>
        {/* Menu Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 24px', borderBottom: '1px solid rgba(201,162,39,0.2)',
          background: 'rgba(10,25,49,0.98)',
          position: 'sticky', top: 0, zIndex: 2,
        }}>
          <Link href="/" onClick={() => setOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
            <Image src="/assets/images/logo-icon.svg" alt="Khan Construction" width={40} height={40} />
            <span style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.3rem', fontWeight: 700, color: '#C9A227', letterSpacing: '0.08em' }}>KHAN CONSTRUCTION</span>
          </Link>
          <button onClick={() => setOpen(false)} style={{
            background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.3)',
            borderRadius: '50%', width: 44, height: 44, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#C9A227', fontSize: '1.2rem', fontWeight: 300,
          }}>✕</button>
        </div>

        {/* Nav Links */}
        <div style={{ flex: 1, padding: '32px 24px' }}>
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: '20px 0',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
                textDecoration: 'none',
                color: pathname === link.href ? '#C9A227' : 'rgba(255,255,255,0.85)',
                fontFamily: 'Oswald, sans-serif', fontSize: '1.5rem',
                fontWeight: pathname === link.href ? 700 : 400,
                letterSpacing: '0.05em', textTransform: 'uppercase',
                transform: open ? 'translateX(0)' : 'translateX(40px)',
                opacity: open ? 1 : 0,
                transition: `all 0.4s ${i * 0.07}s`,
              }}
            >
              <span style={{ fontSize: '1.4rem' }}>{link.icon}</span>
              {link.label}
              {pathname === link.href && (
                <span style={{ marginLeft: 'auto', color: '#C9A227', fontSize: '1rem' }}>●</span>
              )}
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ padding: '24px', borderTop: '1px solid rgba(201,162,39,0.2)' }}>
          <Link href="/contact" onClick={() => setOpen(false)} style={{
            display: 'block', textAlign: 'center',
            background: '#C9A227', color: '#0A1931',
            padding: '16px', borderRadius: 6,
            fontFamily: 'Oswald, sans-serif', fontWeight: 700,
            fontSize: '1.1rem', letterSpacing: '0.08em',
            textTransform: 'uppercase', textDecoration: 'none',
            marginBottom: 12,
          }}>
            📞 Free Consultation
          </Link>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <a href="https://wa.me/917275871303" target="_blank" rel="noreferrer" style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 8, padding: '12px', borderRadius: 6, textDecoration: 'none',
              background: '#25D366', color: 'white',
              fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '0.95rem',
            }}>
              WhatsApp
            </a>
            <a href="tel:7275871303" style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 8, padding: '12px', borderRadius: 6, textDecoration: 'none',
              background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)',
              fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '0.95rem',
            }}>
              📞 Call Now
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .hamburger-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
