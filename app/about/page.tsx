import { query } from '@/lib/db';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import StatsBar from '@/components/public/StatsBar';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'About Us | Khan Construction' };
export const revalidate = 60;

async function getData() {
  try {
    const [settingsRes, timelineRes, whyRes] = await Promise.all([
      query('SELECT key, value FROM site_settings'),
      query('SELECT * FROM timeline ORDER BY sort_order'),
      query('SELECT * FROM why_us WHERE is_active=true ORDER BY sort_order'),
    ]);
    const settings: Record<string,string> = {};
    settingsRes.rows.forEach((r: {key:string;value:string}) => { settings[r.key] = r.value; });
    return { settings, timeline: timelineRes.rows, whyUs: whyRes.rows };
  } catch {
    return { settings: {}, timeline: [], whyUs: [] };
  }
}

export default async function AboutPage() {
  const { settings, timeline, whyUs } = await getData();

  return (
    <>
      <Navbar />
      <section className="hero hero--about">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">About Khan Construction</div>
          <h1 className="hero-title">
            <span className="title-khan">ABOUT</span>
            <span className="title-construction">KHAN CONSTRUCTION</span>
          </h1>
          <p className="hero-tagline">Building Trust, <span className="gold">Creating Futures</span></p>
          <div className="hero-btns">
            <Link href="/contact" className="btn btn-gold">Free Consultation</Link>
            <Link href="/projects" className="btn btn-outline">View Projects</Link>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Who We Are</span>
            <h2>Your Dream, Our Responsibility</h2>
            <div className="gold-underline" />
          </div>
          <div className="about-split">
            <div className="about-photo-card">
              <div className="about-photo" />
            </div>
            <div className="about-text">
              <p dangerouslySetInnerHTML={{__html: settings.about_text || 'Khan Construction is a trusted construction company that completes residential, commercial and renovation projects with quality and professionalism. We have been proudly serving clients across Uttar Pradesh since 2015.'}} />
              <p>Our focus is not just building structures — it&apos;s building long-term trust with our clients. Every project is handled as if it were our own home.</p>
              <p>In every project, quality material, expert supervision and timely delivery are our top priorities. We don&apos;t cut corners — ever.</p>
              <div className="about-cta-row">
                <Link href="/contact" className="btn btn-gold">Get Free Consultation</Link>
                <Link href="/projects" className="btn btn-outline-navy">See Our Work</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow light">Our Purpose</span>
            <h2 className="light">Mission &amp; Vision</h2>
            <div className="gold-underline" />
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon"><i className="fa fa-bullseye" /></div>
              <div className="service-body">
                <h3>Our Mission</h3>
                <p dangerouslySetInnerHTML={{__html: settings.mission_text || 'To provide every client with the best quality construction, transparent pricing and timely delivery — without exception.'}} />
              </div>
            </div>
            <div className="service-card">
              <div className="service-icon"><i className="fa fa-binoculars" /></div>
              <div className="service-body">
                <h3>Our Vision</h3>
                <p dangerouslySetInnerHTML={{__html: settings.vision_text || 'To become the most trusted and respected construction company in Uttar Pradesh — a name every family can rely on.'}} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER'S MESSAGE */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Founder&apos;s Message</span>
            <h2>Message From Our Founder</h2>
            <div className="gold-underline" />
          </div>
          <div className="testimonial-card static">
            <div className="stars">★★★★★</div>
            <p>&ldquo;{settings.founder_quote || 'Every project is not just a construction job for us — it is the responsibility of turning someone\'s dream into reality.'}&rdquo;</p>
            <div className="client-info">
              <div className="client-avatar">K</div>
              <div>
                <strong>{settings.founder_name || 'Mohammad Khan'}</strong>
                <span>{settings.founder_title || 'Founder & Director, Khan Construction'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsBar settings={settings} />

      {/* TIMELINE */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Company Journey</span>
            <h2>Our Growth Timeline</h2>
            <div className="gold-underline" />
          </div>
          <div className="process-steps" style={{background:'var(--navy)', padding:'40px', borderRadius:'var(--radius)'}}>
            {timeline.map((t: {id:number;year:string;title:string;description:string;icon:string}) => (
              <div key={t.id} className="process-step">
                <div className="step-number">{t.year}</div>
                <div className="step-content">
                  <div className="step-icon"><i className={t.icon} /></div>
                  <h4>{t.title}</h4>
                  <p dangerouslySetInnerHTML={{__html: t.description}} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CLIENTS TRUST US */}
      <section className="section section-gold">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow dark">Quality First</span>
            <h2 className="dark">Why Clients Trust Us</h2>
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

      {/* CTA */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <h2 className="light">Ready To Build Your Dream Project?</h2>
            <p className="cta-sub">Contact Khan Construction today for a free consultation — no obligations.</p>
            <Link href="/contact" className="btn btn-gold cta-btn">Contact Us Now</Link>
          </div>
        </div>
      </section>

      <Footer settings={settings} />
    </>
  );
}
