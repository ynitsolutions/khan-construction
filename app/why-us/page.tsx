import { query } from '@/lib/db';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Why Choose Us | Khan Construction' };
export const revalidate = 60;

async function getData() {
  try {
    const [settingsRes, whyRes, testimonialsRes] = await Promise.all([
      query('SELECT key, value FROM site_settings'),
      query('SELECT * FROM why_us WHERE is_active=true ORDER BY sort_order'),
      query('SELECT * FROM testimonials WHERE is_active=true ORDER BY sort_order'),
    ]);
    const settings: Record<string,string> = {};
    settingsRes.rows.forEach((r: {key:string;value:string}) => { settings[r.key] = r.value; });
    return { settings, whyUs: whyRes.rows, testimonials: testimonialsRes.rows };
  } catch {
    return { settings: {}, whyUs: [], testimonials: [] };
  }
}

export default async function WhyUsPage() {
  const { settings, whyUs, testimonials } = await getData();

  return (
    <>
      <Navbar />
      <section className="hero hero--why">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">Why Choose Us</div>
          <h1 className="hero-title">
            <span className="title-khan">WHY</span>
            <span className="title-construction">KHAN CONSTRUCTION</span>
          </h1>
          <p className="hero-tagline">Building on <span className="gold">Trust & Quality</span></p>
        </div>
      </section>

      <section className="section section-gold">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow dark">Our Strengths</span>
            <h2 className="dark">Why Choose Khan Construction?</h2>
            <div className="navy-underline" />
          </div>
          <div className="why-grid">
            {whyUs.map((w: {id:number;title:string;description:string;icon:string}) => (
              <div key={w.id} className="why-card">
                <div className="why-icon"><i className={w.icon} /></div>
                <h4>{w.title}</h4>
                <p dangerouslySetInnerHTML={{__html: w.description}} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Client Reviews</span>
            <h2>What Our Customers Say</h2>
            <div className="gold-underline" />
          </div>
          <div style={{display:'grid', gap:24, gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))'}}>
            {testimonials.map((t: {id:number;client_name:string;client_location:string;review:string;rating:number}) => (
              <div key={t.id} className="testimonial-card static">
                <div className="stars">{'★'.repeat(t.rating)}</div>
                <p>&ldquo;{t.review}&rdquo;</p>
                <div className="client-info">
                  <div className="client-avatar">{t.client_name[0]}</div>
                  <div>
                    <strong>{t.client_name}</strong>
                    <span>{t.client_location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <h2 className="light">Ready To Experience The Difference?</h2>
            <p className="cta-sub">Join 250+ happy clients who trusted Khan Construction.</p>
            <Link href="/contact" className="btn btn-gold cta-btn">Get Free Consultation</Link>
          </div>
        </div>
      </section>

      <Footer settings={settings} />
    </>
  );
}
