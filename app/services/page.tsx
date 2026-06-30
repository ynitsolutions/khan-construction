import { query } from '@/lib/db';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Our Services | Khan Construction' };
export const revalidate = 60;

async function getData() {
  try {
    const [settingsRes, servicesRes, processRes] = await Promise.all([
      query('SELECT key, value FROM site_settings'),
      query('SELECT * FROM services WHERE is_active=true ORDER BY sort_order'),
      query('SELECT * FROM process_steps WHERE is_active=true ORDER BY sort_order'),
    ]);
    const settings: Record<string,string> = {};
    settingsRes.rows.forEach((r: {key:string;value:string}) => { settings[r.key] = r.value; });
    return { settings, services: servicesRes.rows, process: processRes.rows };
  } catch {
    return { settings: {}, services: [], process: [] };
  }
}

export default async function ServicesPage() {
  const { settings, services, process } = await getData();

  return (
    <>
      <Navbar />
      <section className="hero hero--services">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">Our Services</div>
          <h1 className="hero-title">
            <span className="title-khan">WHAT WE</span>
            <span className="title-construction">BUILD</span>
          </h1>
          <p className="hero-tagline">Complete solutions from <span className="gold">Plan to Handover</span></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Our Services</span>
            <h2>What We Build</h2>
            <div className="gold-underline" />
          </div>
          <div className="services-grid">
            {services.map((s: {id:number;title:string;description:string;icon:string;is_featured:boolean;image_url?:string}) => (
              <div key={s.id} className={`service-card ${s.is_featured ? 'featured' : ''}`}>
                <div className="service-icon"><i className={s.icon} /></div>
                <div className="service-img" style={s.image_url ? {backgroundImage:`url(${s.image_url})`, backgroundSize:'cover', backgroundPosition:'center'} : {}} />
                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p dangerouslySetInnerHTML={{__html: s.description}} />
                </div>
                {s.is_featured && <div className="featured-tag">Most Popular</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow light">Our Process</span>
            <h2 className="light">How We Work</h2>
            <div className="gold-underline" />
          </div>
          <div className="process-steps">
            {process.map((p: {id:number;step_number:string;title:string;description:string;icon:string}) => (
              <div key={p.id} className="process-step">
                <div className="step-number">{p.step_number}</div>
                <div className="step-content">
                  <div className="step-icon"><i className={p.icon} /></div>
                  <h4>{p.title}</h4>
                  <p dangerouslySetInnerHTML={{__html: p.description}} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-gold">
        <div className="container">
          <div className="section-header">
            <h2 className="dark">Ready to Start Your Project?</h2>
            <p style={{color:'var(--navy)', margin:'16px 0 28px', fontSize:'1.05rem'}}>Get a free consultation from our expert team today.</p>
            <Link href="/contact" className="btn btn-outline-navy">Contact Us Now</Link>
          </div>
        </div>
      </section>

      <Footer settings={settings} />
    </>
  );
}
