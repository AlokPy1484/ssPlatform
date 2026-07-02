import { testimonials } from '@/lib/data';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

export function TestimonialsSection() {
  return (
    <section id="testimonials">
      <div className="testimonials-inner">
        <RevealOnScroll>
          <div className="section-label">Word of Mouth</div>
          <h2 className="serif-heading">Don't just take our word for it.</h2>
        </RevealOnScroll>
        
        <div className="testimonials-grid">
          {testimonials.map((testi, i) => (
            <RevealOnScroll key={i} delay={i * 0.15} className="testi-card">
              <div className="testi-stars">
                {'★'.repeat(testi.stars)}
                {'☆'.repeat(5 - testi.stars)}
              </div>
              <p className="testi-text">{testi.text}</p>
              <div className="testi-author">
                <div className="testi-avatar">{testi.initial}</div>
                <div>
                  <div className="testi-name">{testi.name}</div>
                  <div className="testi-loc">{testi.location}</div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
