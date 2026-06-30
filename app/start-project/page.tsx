'use client';
import { useState } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import Link from 'next/link';

interface FormData {
  full_name: string; mobile: string; whatsapp: string; email: string;
  city: string; state: string; site_address: string; landmark: string;
  map_link: string; plot_size: string; dimensions: string; facing: string;
  corner_plot: string; project_type: string; floors: string; basement: string;
  lift: string; parking: string; terrace: string; plot_area: string;
  built_area: string; covered_area: string; open_area: string;
  budget_min: string; budget_max: string; package_pref: string;
  services_required: string[]; cement: string; steel: string;
  tiles: string; sanitary: string; finish_level: string; timeline: string;
  contact_mode: string; site_visit_date: string; site_visit_time: string;
  message: string; agree: boolean;
}

const empty: FormData = {
  full_name:'', mobile:'', whatsapp:'', email:'', city:'', state:'',
  site_address:'', landmark:'', map_link:'', plot_size:'', dimensions:'',
  facing:'', corner_plot:'', project_type:'', floors:'', basement:'',
  lift:'', parking:'', terrace:'', plot_area:'', built_area:'',
  covered_area:'', open_area:'', budget_min:'', budget_max:'',
  package_pref:'', services_required:[], cement:'', steel:'', tiles:'',
  sanitary:'', finish_level:'', timeline:'', contact_mode:'',
  site_visit_date:'', site_visit_time:'', message:'', agree: false,
};

const servicesList = [
  'Architecture Design','2D Plan','3D Elevation','Structural Design',
  'Construction','Interior Design','Electrical','Plumbing',
  'Modular Kitchen','False Ceiling','Boundary Wall','Government Approval',
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, fontFamily:'Oswald,sans-serif', color:'var(--navy)', fontSize:'1.08rem', letterSpacing:'0.04em', textTransform:'uppercase', margin:'6px 0 20px' }}>
      <span style={{ width:11, height:11, borderRadius:'50%', background:'var(--gold)', boxShadow:'0 0 0 5px rgba(201,162,39,0.14)', flexShrink:0, display:'block' }} />
      {children}
    </div>
  );
}

function Divider() {
  return <div style={{ height:1, background:'linear-gradient(90deg, transparent, rgba(201,162,39,0.45), transparent)', margin:'20px 0 24px' }} />;
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:7, marginBottom:16 }}>
      <label style={{ fontSize:'0.8rem', fontWeight:800, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--navy)' }}>{label}</label>
      {children}
      {hint && <span style={{ fontSize:'0.82rem', color:'var(--text-lt)' }}>{hint}</span>}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width:'100%', padding:'13px 15px', border:'1px solid rgba(10,25,49,0.14)',
  borderRadius:14, background:'#fff', color:'var(--text)', outline:'none',
  fontFamily:'Inter,sans-serif', fontSize:'0.95rem', transition:'all 0.3s',
};

const selectStyle: React.CSSProperties = { ...inputStyle };
const textareaStyle: React.CSSProperties = { ...inputStyle, minHeight:110, resize:'vertical', lineHeight:1.6 };

export default function StartProjectPage() {
  const [form, setForm] = useState<FormData>(empty);
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');
  const [toast, setToast] = useState('');

  const set = (key: keyof FormData, val: string | boolean | string[]) =>
    setForm(prev => ({ ...prev, [key]: val }));

  const toggleService = (s: string) => {
    const arr = form.services_required;
    set('services_required', arr.includes(s) ? arr.filter(x => x !== s) : [...arr, s]);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.agree) { showToast('Please agree to the terms first.'); return; }
    setStatus('loading');
    try {
      const res = await fetch('/api/project-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm(empty);
        showToast(`Thank you, ${form.full_name || 'client'}! Your project request has been submitted.`);
      } else { setStatus('error'); showToast('Something went wrong. Please try again.'); }
    } catch { setStatus('error'); showToast('Network error. Please try again.'); }
  };

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero hero--services" style={{ backgroundImage:"linear-gradient(rgba(10,25,49,.82),rgba(10,25,49,.82)),url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80')", backgroundSize:'cover', backgroundPosition:'center' }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">Project Inquiry · Site Visit · Quotation</div>
          <h1 className="hero-title">
            <span className="title-khan">START</span>
            <span className="title-construction">YOUR PROJECT</span>
          </h1>
          <p className="hero-tagline">Your Dream, <span className="gold">Our Responsibility</span></p>
          <div className="hero-pills">
            <span>Plan</span><i className="fa fa-circle-dot" />
            <span>Design</span><i className="fa fa-circle-dot" />
            <span>Construction</span><i className="fa fa-circle-dot" />
            <span>Finish</span><i className="fa fa-circle-dot" />
            <span>Handover</span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Project Requirement Form</span>
            <h2>Share Your Construction Details</h2>
            <div className="gold-underline" />
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'0.85fr 1.4fr', gap:40, alignItems:'start' }}>

            {/* SIDEBAR */}
            <aside style={{ display:'grid', gap:18, position:'sticky', top:20 }} className="project-sidebar">
              {/* Info Card */}
              <div style={{ background:'#fff', borderRadius:'var(--radius)', boxShadow:'var(--shadow)', border:'1px solid rgba(10,25,49,0.1)', padding:24 }}>
                <h3 style={{ fontFamily:'Oswald,sans-serif', fontSize:'1.4rem', color:'var(--navy)', textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:10 }}>What&apos;s In The Form?</h3>
                <p style={{ color:'var(--text-lt)', lineHeight:1.75, fontSize:'0.95rem' }}>Share your personal info, plot details, construction type, budget and timeline — and we&apos;ll prepare an accurate plan and estimate for you.</p>
                <div style={{ marginTop:18, display:'grid', gap:12 }}>
                  {[
                    { icon:'fa fa-user', title:'Personal & Contact', desc:'Name, phone, WhatsApp, email, city and state.' },
                    { icon:'fa fa-location-dot', title:'Site Information', desc:'Plot address, landmark, map link, dimensions and facing.' },
                    { icon:'fa fa-sitemap', title:'Project & Budget', desc:'Type, floors, budget range and package preference.' },
                  ].map(item => (
                    <div key={item.title} style={{ display:'flex', gap:12, alignItems:'flex-start', padding:'13px 14px', background:'linear-gradient(180deg,#fff,#fbfcff)', border:'1px solid rgba(10,25,49,0.08)', borderRadius:14 }}>
                      <span style={{ width:36, height:36, borderRadius:12, display:'grid', placeItems:'center', background:'rgba(201,162,39,0.12)', color:'var(--gold)', flexShrink:0 }}>
                        <i className={item.icon} />
                      </span>
                      <div>
                        <strong style={{ display:'block', color:'var(--navy)', fontSize:'0.94rem', marginBottom:2 }}>{item.title}</strong>
                        <span style={{ display:'block', color:'var(--text-lt)', fontSize:'0.86rem', lineHeight:1.5 }}>{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginTop:14 }}>
                  {['Free Site Visit','Custom Quote','Professional Planning'].map(b => (
                    <span key={b} style={{ padding:'6px 10px', borderRadius:999, background:'rgba(201,162,39,0.11)', color:'#876a08', fontSize:'0.78rem', fontWeight:700, letterSpacing:'0.04em' }}>{b}</span>
                  ))}
                </div>
              </div>

              {/* Call Card */}
              <div style={{ background:'linear-gradient(135deg,var(--navy),#172d52)', borderRadius:'var(--radius)', padding:22, position:'relative', overflow:'hidden' }}>
                <div style={{ position:'absolute', right:-42, top:-42, width:140, height:140, borderRadius:'50%', background:'rgba(201,162,39,0.12)' }} />
                <h4 style={{ fontFamily:'Oswald,sans-serif', fontSize:'1.2rem', textTransform:'uppercase', letterSpacing:'0.04em', color:'#fff', marginBottom:8, position:'relative', zIndex:1 }}>Need Quick Help?</h4>
                <p style={{ color:'rgba(255,255,255,0.74)', fontSize:'0.92rem', lineHeight:1.7, marginBottom:14, position:'relative', zIndex:1 }}>
                  Direct call ya WhatsApp se bhi contact kar sakte hain.
                </p>
                <div style={{ display:'grid', gap:10, position:'relative', zIndex:1 }}>
                  {[
                    { href:'tel:7275871303', icon:'fa fa-phone', label:'72758 71303' },
                    { href:'tel:8127517561', icon:'fa fa-phone', label:'81275 17561' },
                    { href:'https://wa.me/917275871303', icon:'fab fa-whatsapp', label:'WhatsApp Chat' },
                  ].map(a => (
                    <a key={a.href} href={a.href} target={a.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                      style={{ display:'flex', alignItems:'center', gap:10, padding:'11px 12px', borderRadius:14, background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.08)', color:'#fff', textDecoration:'none', fontSize:'0.9rem', transition:'all 0.3s' }}>
                      <i className={a.icon} style={{ color:'var(--gold)' }} /> {a.label}
                    </a>
                  ))}
                </div>
              </div>
            </aside>

            {/* FORM */}
            <main style={{ background:'#fff', borderRadius:'var(--radius)', boxShadow:'var(--shadow)', border:'1px solid rgba(10,25,49,0.1)', overflow:'hidden' }}>
              <div style={{ padding:'26px 26px 22px', background:'linear-gradient(135deg,rgba(10,25,49,0.04),rgba(201,162,39,0.08))', borderBottom:'1px solid rgba(10,25,49,0.1)' }}>
                <h2 style={{ fontFamily:'Oswald,sans-serif', fontSize:'clamp(1.6rem,3vw,2.2rem)', color:'var(--navy)', textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:8 }}>Project Inquiry Form</h2>
                <p style={{ color:'var(--text-lt)', lineHeight:1.75 }}>Fill the form below to send your project details. The more information you provide, the more accurate our plan and estimate will be.</p>
              </div>

              <div style={{ padding:26 }}>
                <form onSubmit={handleSubmit}>
                  {/* Personal Info */}
                  <SectionTitle>Personal Information</SectionTitle>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }} className="form-grid">
                    <Field label="Full Name *">
                      <input style={inputStyle} value={form.full_name} onChange={e => set('full_name', e.target.value)} placeholder="Enter full name" required />
                    </Field>
                    <Field label="Mobile Number *">
                      <input style={inputStyle} type="tel" value={form.mobile} onChange={e => set('mobile', e.target.value)} placeholder="Enter mobile number" required />
                    </Field>
                    <Field label="WhatsApp Number">
                      <input style={inputStyle} type="tel" value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} placeholder="Enter WhatsApp number" />
                    </Field>
                    <Field label="Email Address">
                      <input style={inputStyle} type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="Enter email address" />
                    </Field>
                    <Field label="City">
                      <input style={inputStyle} value={form.city} onChange={e => set('city', e.target.value)} placeholder="Enter city" />
                    </Field>
                    <Field label="State">
                      <input style={inputStyle} value={form.state} onChange={e => set('state', e.target.value)} placeholder="Enter state" />
                    </Field>
                  </div>

                  <Divider />

                  {/* Site Info */}
                  <SectionTitle>Site Information</SectionTitle>
                  <Field label="Plot / Site Address *">
                    <textarea style={textareaStyle} value={form.site_address} onChange={e => set('site_address', e.target.value)} placeholder="Complete site address" required />
                  </Field>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }} className="form-grid">
                    <Field label="Landmark">
                      <input style={inputStyle} value={form.landmark} onChange={e => set('landmark', e.target.value)} placeholder="Nearby landmark" />
                    </Field>
                    <Field label="Google Map Link">
                      <input style={inputStyle} type="url" value={form.map_link} onChange={e => set('map_link', e.target.value)} placeholder="Paste Google Maps link" />
                    </Field>
                    <Field label="Plot Size (sq.ft.)">
                      <input style={inputStyle} type="number" value={form.plot_size} onChange={e => set('plot_size', e.target.value)} placeholder="e.g. 1200" />
                    </Field>
                    <Field label="Plot Dimensions">
                      <input style={inputStyle} value={form.dimensions} onChange={e => set('dimensions', e.target.value)} placeholder="e.g. 30 x 40" />
                    </Field>
                    <Field label="Facing Direction">
                      <select style={selectStyle} value={form.facing} onChange={e => set('facing', e.target.value)}>
                        <option value="">Select facing</option>
                        {['East','West','North','South'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field label="Corner Plot?">
                      <select style={selectStyle} value={form.corner_plot} onChange={e => set('corner_plot', e.target.value)}>
                        <option value="">Select</option>
                        <option>Yes</option><option>No</option>
                      </select>
                    </Field>
                  </div>

                  <Divider />

                  {/* Construction Details */}
                  <SectionTitle>Construction Details</SectionTitle>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }} className="form-grid">
                    <Field label="Construction Type *">
                      <select style={selectStyle} value={form.project_type} onChange={e => set('project_type', e.target.value)} required>
                        <option value="">Select project type</option>
                        {['New House','Renovation','Commercial Building','Villa','Apartment','Office','Boundary Wall','Other'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field label="No. of Floors">
                      <select style={selectStyle} value={form.floors} onChange={e => set('floors', e.target.value)}>
                        <option value="">Select floors</option>
                        {['G','G+1','G+2','G+3','G+4 or more'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    {[
                      { key:'basement', label:'Basement Required?' },
                      { key:'lift', label:'Lift Required?' },
                      { key:'parking', label:'Parking Required?' },
                      { key:'terrace', label:'Terrace Required?' },
                    ].map(({ key, label }) => (
                      <Field key={key} label={label}>
                        <select style={selectStyle} value={form[key as keyof FormData] as string} onChange={e => set(key as keyof FormData, e.target.value)}>
                          <option value="">Select</option>
                          <option>Yes</option><option>No</option>
                        </select>
                      </Field>
                    ))}
                  </div>

                  <Divider />

                  {/* Area & Budget */}
                  <SectionTitle>Area & Budget</SectionTitle>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:16 }} className="form-grid">
                    {[
                      { key:'plot_area', label:'Plot Area (sq.ft.)' },
                      { key:'built_area', label:'Built-up Area (sq.ft.)' },
                      { key:'covered_area', label:'Covered Area (sq.ft.)' },
                      { key:'open_area', label:'Open Area (sq.ft.)' },
                      { key:'budget_min', label:'Budget From (₹)' },
                      { key:'budget_max', label:'Budget To (₹)' },
                    ].map(({ key, label }) => (
                      <Field key={key} label={label}>
                        <input style={inputStyle} type="number" value={form[key as keyof FormData] as string} onChange={e => set(key as keyof FormData, e.target.value)} placeholder={label} />
                      </Field>
                    ))}
                  </div>

                  <Field label="Package Preference" hint="Package choose nahi karna ho to custom quotation diya ja sakta hai.">
                    <div style={{ display:'flex', flexWrap:'wrap', gap:10, marginTop:4 }}>
                      {['₹1400 / sq.ft','₹1600 / sq.ft','₹1800 / sq.ft','Custom'].map(pkg => (
                        <label key={pkg} style={{ display:'inline-flex', alignItems:'center', gap:10, padding:'11px 16px', borderRadius:999, border:`1.5px solid ${form.package_pref === pkg ? 'var(--gold)' : 'rgba(10,25,49,0.12)'}`, background: form.package_pref === pkg ? 'rgba(201,162,39,0.1)' : '#fff', cursor:'pointer', fontSize:'0.92rem', color:'var(--text)', transition:'all 0.3s' }}>
                          <input type="radio" name="package" value={pkg} checked={form.package_pref === pkg} onChange={() => set('package_pref', pkg)} style={{ accentColor:'var(--gold)', width:16, height:16, margin:0 }} />
                          {pkg}
                        </label>
                      ))}
                    </div>
                  </Field>

                  <Divider />

                  {/* Services */}
                  <SectionTitle>Services Required</SectionTitle>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:16 }} className="form-grid">
                    {servicesList.map(s => (
                      <label key={s} style={{ display:'flex', gap:10, alignItems:'flex-start', padding:'12px 14px', border:`1.5px solid ${form.services_required.includes(s) ? 'var(--gold)' : 'rgba(10,25,49,0.1)'}`, borderRadius:14, background: form.services_required.includes(s) ? 'rgba(201,162,39,0.06)' : 'linear-gradient(180deg,#fff,#fbfcff)', cursor:'pointer', transition:'all 0.3s' }}>
                        <input type="checkbox" checked={form.services_required.includes(s)} onChange={() => toggleService(s)} style={{ width:18, height:18, marginTop:2, accentColor:'var(--gold)', flexShrink:0 }} />
                        <span style={{ fontSize:'0.93rem', lineHeight:1.45, color:'var(--text)' }}>{s}</span>
                      </label>
                    ))}
                  </div>

                  <Divider />

                  {/* Materials */}
                  <SectionTitle>Material Preference</SectionTitle>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }} className="form-grid">
                    <Field label="Cement Preference">
                      <select style={selectStyle} value={form.cement} onChange={e => set('cement', e.target.value)}>
                        <option value="">Select cement</option>
                        {['UltraTech','ACC','Ambuja','As per company standard'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field label="Steel Preference">
                      <select style={selectStyle} value={form.steel} onChange={e => set('steel', e.target.value)}>
                        <option value="">Select steel</option>
                        {['Kamdhenu','Tata Tiscon','JSW','As per company standard'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field label="Tile Preference">
                      <select style={selectStyle} value={form.tiles} onChange={e => set('tiles', e.target.value)}>
                        <option value="">Select tile type</option>
                        {['Vitrified','Ceramic','Granite','Premium Brand'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field label="Sanitary Brand">
                      <select style={selectStyle} value={form.sanitary} onChange={e => set('sanitary', e.target.value)}>
                        <option value="">Select brand</option>
                        {['Somany','Cera','Jaquar','As per company standard'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                  </div>
                  <Field label="Finish Level">
                    <div style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
                      {['Economy','Standard','Premium'].map(f => (
                        <label key={f} style={{ display:'inline-flex', alignItems:'center', gap:10, padding:'11px 20px', borderRadius:999, border:`1.5px solid ${form.finish_level === f ? 'var(--gold)' : 'rgba(10,25,49,0.12)'}`, background: form.finish_level === f ? 'rgba(201,162,39,0.1)' : '#fff', cursor:'pointer', fontSize:'0.92rem', transition:'all 0.3s' }}>
                          <input type="radio" name="finish" value={f} checked={form.finish_level === f} onChange={() => set('finish_level', f)} style={{ accentColor:'var(--gold)', width:16, height:16, margin:0 }} />
                          {f}
                        </label>
                      ))}
                    </div>
                  </Field>

                  <Divider />

                  {/* Timeline */}
                  <SectionTitle>Timeline & Site Visit</SectionTitle>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }} className="form-grid">
                    <Field label="Preferred Timeline">
                      <select style={selectStyle} value={form.timeline} onChange={e => set('timeline', e.target.value)}>
                        <option value="">Select timeline</option>
                        {['Immediately','Within 1 Month','Within 3 Months','Within 6 Months','Just Planning'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field label="Preferred Contact Mode">
                      <select style={selectStyle} value={form.contact_mode} onChange={e => set('contact_mode', e.target.value)}>
                        <option value="">Select contact mode</option>
                        {['Phone','WhatsApp','Email'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field label="Preferred Site Visit Date">
                      <input style={inputStyle} type="date" value={form.site_visit_date} onChange={e => set('site_visit_date', e.target.value)} />
                    </Field>
                    <Field label="Preferred Site Visit Time">
                      <input style={inputStyle} type="time" value={form.site_visit_time} onChange={e => set('site_visit_time', e.target.value)} />
                    </Field>
                  </div>

                  <Field label="Additional Requirements">
                    <textarea style={textareaStyle} value={form.message} onChange={e => set('message', e.target.value)} placeholder="Apni complete requirements detail me likhein..." />
                  </Field>

                  {/* Terms */}
                  <label style={{ display:'flex', gap:12, alignItems:'flex-start', padding:16, border:'1px solid rgba(10,25,49,0.1)', borderRadius:18, background:'linear-gradient(180deg,#fff,#fafcff)', marginBottom:20, cursor:'pointer' }}>
                    <input type="checkbox" checked={form.agree} onChange={e => set('agree', e.target.checked)} required style={{ width:18, height:18, marginTop:3, accentColor:'var(--gold)', flexShrink:0 }} />
                    <span style={{ color:'var(--text)', lineHeight:1.6, fontSize:'0.94rem' }}>
                      I agree that Khan Construction may contact me regarding my inquiry, site visit, and quotation. I confirm that the information provided is correct.
                    </span>
                  </label>

                  {/* Actions */}
                  <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
                    <button type="submit" className="btn btn-gold" style={{ flex:1, justifyContent:'center', fontSize:'1.05rem', padding:'15px 24px' }} disabled={status === 'loading'}>
                      <i className="fa fa-paper-plane" /> {status === 'loading' ? 'Submitting...' : 'Submit Project Request'}
                    </button>
                    <button type="reset" onClick={() => setForm(empty)} className="btn" style={{ flex:1, justifyContent:'center', background:'#eef2ff', color:'var(--navy)', border:'1px solid #dbe5ff', fontSize:'1.05rem', padding:'15px 24px' }}>
                      <i className="fa fa-rotate-left" /> Reset Form
                    </button>
                  </div>

                  {status === 'success' && (
                    <div style={{ marginTop:16, padding:'14px 18px', background:'#dcfce7', color:'#16a34a', borderRadius:12, textAlign:'center', fontWeight:600 }}>
                      ✅ Project request submitted successfully! We will contact you soon.
                    </div>
                  )}
                </form>
              </div>
            </main>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section section-dark">
        <div className="container">
          <div style={{ background:'var(--navy)', color:'#fff', borderRadius:24, padding:'34px 24px', textAlign:'center', boxShadow:'var(--shadow)', border:'1px solid rgba(201,162,39,0.18)' }}>
            <h3 style={{ fontFamily:'Oswald,sans-serif', fontSize:'clamp(1.6rem,3vw,2.2rem)', textTransform:'uppercase', letterSpacing:'0.04em', color:'var(--gold)', marginBottom:10 }}>Ready To Build?</h3>
            <p style={{ color:'rgba(255,255,255,0.72)', maxWidth:760, margin:'0 auto 18px', lineHeight:1.7 }}>
              Aapka sapna sirf ek form se start ho sakta hai. Project request bhejiye aur Khan Construction team aapke site ke hisaab se next step batayegi.
            </p>
            <Link href="/contact" className="btn btn-gold" style={{ margin:'0 6px' }}>Talk To Our Team</Link>
            <Link href="/projects" className="btn btn-outline" style={{ margin:'0 6px' }}>View Projects</Link>
          </div>
        </div>
      </section>

      <Footer />

      {/* Toast */}
      {toast && (
        <div style={{ position:'fixed', left:'50%', bottom:22, transform:'translateX(-50%)', background:'rgba(10,25,49,0.96)', color:'#fff', border:'1px solid rgba(201,162,39,0.24)', borderRadius:16, padding:'14px 20px', boxShadow:'var(--shadow)', zIndex:9999, maxWidth:'92vw', display:'flex', alignItems:'center', gap:10 }}>
          <i className="fa fa-circle-check" style={{ color:'var(--gold)' }} /> {toast}
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .project-sidebar { position: static !important; }
        }
        @media (max-width: 768px) {
          .project-sidebar { display: none !important; }
          section > div > div[style*="grid-template-columns: 0.85fr"] {
            grid-template-columns: 1fr !important;
          }
          .form-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
