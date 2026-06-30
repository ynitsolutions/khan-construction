'use client';
import { useEffect, useRef, useState } from 'react';

interface Stat {
  target: number;
  label: string;
  suffix: string;
}

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const duration = 2000;
          const step = Math.ceil(target / (duration / 16));
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else setCount(start);
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref} className="stat-num">{count}</span>;
}

export default function StatsBar({ settings }: { settings?: Record<string, string> }) {
  const stats: Stat[] = [
    { target: parseInt(settings?.stats_projects || '250'), label: 'Projects Completed', suffix: '+' },
    { target: parseInt(settings?.stats_years || '10'), label: 'Years Experience', suffix: '+' },
    { target: parseInt(settings?.stats_satisfaction || '100'), label: 'Client Satisfaction', suffix: '%' },
    { target: parseInt(settings?.stats_team || '50'), label: 'Expert Team Members', suffix: '+' },
  ];

  return (
    <section className="stats-bar">
      {stats.map((stat, i) => (
        <div key={i} style={{ display: 'contents' }}>
          {i > 0 && <div className="stat-divider" />}
          <div className="stat-item">
            <Counter target={stat.target} suffix={stat.suffix} />
            <span className="stat-plus">{stat.suffix}</span>
            <p>{stat.label}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
