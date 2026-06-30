import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'var(--navy)',textAlign:'center',padding:24}}>
      <div>
        <div style={{fontFamily:'Oswald,sans-serif',fontSize:'8rem',color:'var(--gold)',lineHeight:1}}>404</div>
        <h2 style={{fontFamily:'Oswald,sans-serif',color:'white',fontSize:'2rem',margin:'16px 0'}}>Page Not Found</h2>
        <p style={{color:'rgba(255,255,255,0.6)',marginBottom:32}}>The page you are looking for does not exist.</p>
        <Link href="/" style={{background:'var(--gold)',color:'var(--navy)',padding:'14px 32px',borderRadius:4,fontFamily:'Oswald,sans-serif',fontWeight:600,letterSpacing:'0.05em',textDecoration:'none',textTransform:'uppercase'}}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
