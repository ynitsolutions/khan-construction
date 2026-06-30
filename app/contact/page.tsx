import { query } from '@/lib/db';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import ContactForm from '@/components/public/ContactForm';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Contact Us | Khan Construction' };
export const revalidate = 60;

async function getData() {
  try {
    const res = await query('SELECT key, value FROM site_settings');
    const settings: Record<string,string> = {};
    res.rows.forEach((r: {key:string;value:string}) => { settings[r.key] = r.value; });
    return { settings };
  } catch {
    return { settings: {} };
  }
}

export default async function ContactPage() {
  const { settings } = await getData();

  return (
    <>
      <Navbar />
      <section className="hero hero--contact">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">Contact Us</div>
          <h1 className="hero-title">
            <span className="title-khan">GET IN</span>
            <span className="title-construction">TOUCH</span>
          </h1>
          <p className="hero-tagline">We&apos;re here to <span className="gold">help you build</span></p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow light">Reach Us</span>
            <h2 className="light">Get a Free Consultation</h2>
            <div className="gold-underline" />
          </div>
          <div className="contact-wrapper">
            <div className="contact-info">
              <h3>Khan Construction</h3>
              <p className="contact-tagline">Building Trust, Creating Futures</p>
              <div className="contact-item">
                <i className="fa fa-phone" />
                <div>
                  <a href={`tel:${(settings.phone1||'7275871303').replace(/\s/g,'')}`}>{settings.phone1||'72758 71303'}</a>
                  <a href={`tel:${(settings.phone2||'8127517561').replace(/\s/g,'')}`}>{settings.phone2||'81275 17561'}</a>
                </div>
              </div>
              <div className="contact-item">
                <i className="fa fa-envelope" />
                <a href={`mailto:${settings.email||'info@khanconstruction.in'}`}>{settings.email||'info@khanconstruction.in'}</a>
              </div>
              <div className="contact-item">
                <i className="fa fa-location-dot" />
                <span>{settings.address||'Uttar Pradesh, India'}</span>
              </div>
              <div className="contact-social">
                <a href={`https://wa.me/${settings.whatsapp||'917275871303'}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><i className="fab fa-whatsapp" /></a>
                <a href={settings.facebook_url||'#'} aria-label="Facebook"><i className="fab fa-facebook" /></a>
                <a href={settings.instagram_url||'#'} aria-label="Instagram"><i className="fab fa-instagram" /></a>
                <a href={settings.youtube_url||'#'} aria-label="YouTube"><i className="fab fa-youtube" /></a>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Location</span>
            <h2>Find Us</h2>
            <div className="gold-underline" />
          </div>
          <div style={{borderRadius:'var(--radius)', overflow:'hidden', boxShadow:'var(--shadow)', height:400}}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3573.0!2d80.3!3d26.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zKioqKioq!5e0!3m2!1sen!2sin!4v1"
              width="100%" height="400" style={{border:0}} allowFullScreen loading="lazy"
              title="Khan Construction Location"
            />
          </div>
        </div>
      </section>

      <Footer settings={settings} />
    </>
  );
}
