import { query } from '@/lib/db';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Our Projects | Khan Construction' };
export const revalidate = 60;

async function getData() {
  try {
    const [settingsRes, projectsRes] = await Promise.all([
      query('SELECT key, value FROM site_settings'),
      query('SELECT * FROM projects WHERE is_active=true ORDER BY sort_order, created_at DESC'),
    ]);
    const settings: Record<string,string> = {};
    settingsRes.rows.forEach((r: {key:string;value:string}) => { settings[r.key] = r.value; });
    return { settings, projects: projectsRes.rows };
  } catch {
    return { settings: {}, projects: [] };
  }
}

export default async function ProjectsPage() {
  const { settings, projects } = await getData();
  const categories = ['All', ...Array.from(new Set(projects.map((p: {category:string}) => p.category)))];

  return (
    <>
      <Navbar />
      <section className="hero hero--projects">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">Our Portfolio</div>
          <h1 className="hero-title">
            <span className="title-khan">OUR</span>
            <span className="title-construction">PROJECTS</span>
          </h1>
          <p className="hero-tagline">Quality work that <span className="gold">speaks for itself</span></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Portfolio</span>
            <h2>Our Completed Projects</h2>
            <div className="gold-underline" />
          </div>
          <div className="projects-grid">
            {projects.map((p: {id:number;title:string;category:string;location:string;year:number;image_url?:string;is_large:boolean;description:string}, i:number) => (
              <div key={p.id} className={`project-card ${p.is_large || i===0 ? 'large' : ''}`}>
                <div
                  className="project-img"
                  style={p.image_url ? {backgroundImage:`url(${p.image_url})`, backgroundSize:'cover', backgroundPosition:'center', height: (p.is_large || i===0) ? '100%' : '280px'} : {height: (p.is_large || i===0) ? '100%' : '280px'}}
                />
                <div className="project-overlay">
                  <span className="project-tag">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.location} · {p.year}</p>
                </div>
              </div>
            ))}
          </div>
          {projects.length === 0 && (
            <div style={{textAlign:'center', padding:'60px 0', color:'var(--text-lt)'}}>
              <i className="fa fa-building" style={{fontSize:'3rem', marginBottom:16, display:'block', color:'var(--gold)'}} />
              <p>Projects coming soon. Check back later!</p>
            </div>
          )}
        </div>
      </section>
      <Footer settings={settings} />
    </>
  );
}
