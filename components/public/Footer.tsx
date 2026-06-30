import Link from 'next/link';
import Image from 'next/image';

interface Settings {
  phone1?: string;
  phone2?: string;
  email?: string;
  address?: string;
  whatsapp?: string;
}

export default function Footer({ settings }: { settings?: Settings }) {
  const phone1 = settings?.phone1 || '72758 71303';
  const phone2 = settings?.phone2 || '81275 17561';
  const email = settings?.email || 'info@khanconstruction.in';
  const address = settings?.address || 'Uttar Pradesh, India';
  const whatsapp = settings?.whatsapp || '917275871303';

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="nav-logo">
              <Image src="/assets/images/logo-icon.svg" alt="Khan Construction" width={52} height={52} className="logo-icon" />
              <span className="logo-text">
                <span className="logo-khan">KHAN</span>
                <span className="logo-construction">CONSTRUCTION</span>
              </span>
            </Link>
            <p>Your Dream, Our Responsibility.<br />Building Trust, Creating Futures.</p>
          </div>
          <div className="footer-links">
            <h5>Quick Links</h5>
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/services">Services</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-links">
            <h5>Services</h5>
            <Link href="/services">House Construction</Link>
            <Link href="/services">Building Construction</Link>
            <Link href="/services">Complex Construction</Link>
            <Link href="/services">Renovation</Link>
            <Link href="/services">Project Management</Link>
          </div>
          <div className="footer-contact">
            <h5>Contact</h5>
            <p><i className="fa fa-phone" /> <a href={`tel:${phone1.replace(/\s/g, '')}`}>{phone1}</a></p>
            <p><i className="fa fa-phone" /> <a href={`tel:${phone2.replace(/\s/g, '')}`}>{phone2}</a></p>
            <p><i className="fa fa-envelope" /> <a href={`mailto:${email}`}>{email}</a></p>
            <p><i className="fa fa-location-dot" /> {address}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Khan Construction. All Rights Reserved.</p>
          <p>Building a Better India, <span className="gold">Tomorrow</span></p>
        </div>
      </div>
      <a href={`https://wa.me/${whatsapp}`} className="whatsapp-float" target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <i className="fab fa-whatsapp" />
      </a>
    </footer>
  );
}
