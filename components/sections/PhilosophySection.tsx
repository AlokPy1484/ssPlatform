import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import Image from 'next/image';

export function PhilosophySection() {
  return (
    <section id="philosophy">
      <div className="philosophy-inner">
        <RevealOnScroll className="phi-body">
          <div className="phi-label">The Sole Sisters Philosophy</div>
          <h2 className="phi-head">
            "A woman's ambition should never be limited by her shoes."
          </h2>
          <div className="phi-divider"></div>
          <p>
            We don't just sell footwear; we sell confidence. Our goal is to empower women to walk taller, dream bigger, and step into rooms they once hesitated to enter.
          </p>
          <p>
            By cutting out middlemen, traditional retail markups, and celebrity endorsements, we channel every rupee into better materials, better craftsmanship, and fairer wages for our artisans.
          </p>
          
          <div className="phi-stats">
            <div className="phi-stat">
              <h4>10k+</h4>
              <p>Happy Sisters</p>
            </div>
            <div className="phi-stat">
              <h4>0</h4>
              <p>Retail Markup</p>
            </div>
            <div className="phi-stat">
              <h4>100%</h4>
              <p>Vegan Leather</p>
            </div>
            <div className="phi-stat">
              <h4>24/7</h4>
              <p>Wearability</p>
            </div>
          </div>
        </RevealOnScroll>
        
        <RevealOnScroll direction="left" className="phi-image-wrap">
          <Image 
            src="/images/philosophy.jpg" 
            alt="Brand philosophy" 
            width={600} 
            height={560} 
            style={{ width: '100%', height: '560px', objectFit: 'cover' }} 
          />
          <div className="phi-accent"></div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
