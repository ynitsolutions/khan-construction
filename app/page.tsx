import { query } from '@/lib/db';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import StatsBar from '@/components/public/StatsBar';
import TestimonialsSlider from '@/components/public/TestimonialsSlider';
import ContactForm from '@/components/public/ContactForm';
import Image from 'next/image';
import Link from 'next/link';

async function getData() {
  try {
    const [settingsRes, servicesRes, projectsRes, testimonialsRes, whyRes, processRes] = await Promise.all([
      query('SELECT key, value FROM site_settings'),
      query('SELECT * FROM services WHERE is_active=true ORDER BY sort_order LIMIT 5'),
      query('SELECT * FROM projects WHERE is_active=true AND is_featured=true ORDER BY sort_order LIMIT 4'),
      query('SELECT * FROM testimonials WHERE is_active=true ORDER BY sort_order'),
      query('SELECT * FROM why_us WHERE is_active=true ORDER BY sort_order LIMIT 5'),
      query('SELECT * FROM process_steps WHERE is_active=true ORDER BY sort_order'),
    ]);
    const settings: Record<string,string> = {};
    settingsRes.rows.forEach((r: {key:string;value:string}) => { settings[r.key] = r.value; });
    return { settings, services: servicesRes.rows, projects: projectsRes.rows, testimonials: testimonialsRes.rows, whyUs: whyRes.rows, process: processRes.rows };
  } catch {
    return { settings: {}, services: [], projects: [], testimonials: [], whyUs: [], process: [] };
  }
}

export const revalidate = 60;

export default async function HomePage() {
  const { settings, services, projects, testimonials, whyUs, process } = await getData();

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero hero--home" id="home">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">{settings.hero_badge || 'Quality Work · Strong Foundation · Better Tomorrow'}</div>
          <h1 className="hero-title">
            <span className="title-khan">KHAN</span>
            <span className="title-construction">CONSTRUCTION</span>
          </h1>
          <p className="hero-tagline">Your Dream, <span className="gold">Our Responsibility</span></p>
          <div className="hero-pills">
            <span>Plan</span><i className="fa fa-circle-dot" />
            <span>Design</span><i className="fa fa-circle-dot" />
            <span>Construction</span><i className="fa fa-circle-dot" />
            <span>Finish</span><i className="fa fa-circle-dot" />
            <span>Handover</span>
          </div>
          <div className="hero-btns">
            <Link href="/contact" className="btn btn-gold">Free Consultation</Link>
            <Link href="/projects" className="btn btn-outline">Our Projects</Link>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      <StatsBar settings={settings} />

      {/* SERVICES */}
      <section className="section" id="services">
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
                {s.image_url ? (
                  <div className="service-img" style={{backgroundImage:`url(${s.image_url})`, backgroundSize:'cover', backgroundPosition:'center'}} />
                ) : (
                  <div className="service-img service-img--building" />
                )}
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

      {/* PROCESS */}
      <section className="section section-dark" id="process">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow light">Our Process</span>
            <h2 className="light">Step by Step Process</h2>
            <div className="gold-underline" />
          </div>
          <div className="process-track">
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
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Portfolio</span>
            <h2>Our Projects</h2>
            <div className="gold-underline" />
          </div>
          <div className="projects-grid">
            {projects.map((p: {id:number;title:string;category:string;location:string;year:number;image_url?:string;is_large:boolean}, i:number) => (
              <div key={p.id} className={`project-card ${p.is_large || i===0 ? 'large' : ''}`}>
                <div
                  className="project-img"
                  style={p.image_url ? {backgroundImage:`url(${p.image_url})`, backgroundSize:'cover', backgroundPosition:'center'} : {}}
                />
                <div className="project-overlay">
                  <span className="project-tag">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.location} · {p.year}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center', marginTop:40}}>
            <Link href="/projects" className="btn btn-gold">View All Projects</Link>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section section-gold" id="why-us">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow dark">Why Choose Us</span>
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

      {/* TESTIMONIALS */}
      <section className="section" id="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Client Reviews</span>
            <h2>What Our Customers Say</h2>
            <div className="gold-underline" />
          </div>
          <TestimonialsSlider testimonials={testimonials} />
        </div>
      </section>

      {/* CONTACT */}
      <section className="section section-dark" id="contact">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow light">Get In Touch</span>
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
                  <a href={`tel:${(settings.phone1||'7275871303').replace(/\s/g,'')}`}>{settings.phone1 || '72758 71303'}</a>
                  <a href={`tel:${(settings.phone2||'8127517561').replace(/\s/g,'')}`}>{settings.phone2 || '81275 17561'}</a>
                </div>
              </div>
              <div className="contact-item">
                <i className="fa fa-envelope" />
                <a href={`mailto:${settings.email||'info@khanconstruction.in'}`}>{settings.email || 'info@khanconstruction.in'}</a>
              </div>
              <div className="contact-item">
                <i className="fa fa-location-dot" />
                <span>{settings.address || 'Uttar Pradesh, India'}</span>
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

      <Footer settings={settings} />
    </>
  );
}
