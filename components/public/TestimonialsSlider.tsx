'use client';
import { useState, useEffect } from 'react';

interface Testimonial {
  id: number;
  client_name: string;
  client_location: string;
  review: string;
  rating: number;
}

export default function TestimonialsSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  if (!testimonials.length) return null;

  return (
    <>
      <div className="testimonials-slider">
        {testimonials.map((t, i) => (
          <div key={t.id} className={`testimonial-card ${i === active ? 'active' : ''}`}>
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
      <div className="testimonial-dots">
        {testimonials.map((_, i) => (
          <span key={i} className={`dot ${i === active ? 'active' : ''}`} onClick={() => setActive(i)} />
        ))}
      </div>
    </>
  );
}
