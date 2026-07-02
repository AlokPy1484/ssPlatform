import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import Link from 'next/link';
import Image from 'next/image';

export function ExperienceSection() {
  return (
    <section id="experience">
      <div className="experience-grid">
        <div className="exp-images">
          <RevealOnScroll className="exp-img tall">
            <Image 
              src="/images/experience-1.jpg" 
              alt="Editorial shot 1" 
              width={400} 
              height={420} 
              style={{ width: '100%', height: '420px', objectFit: 'cover' }} 
            />
          </RevealOnScroll>
          <RevealOnScroll delay={0.15} className="exp-img">
            <Image 
              src="/images/experience-2.jpg" 
              alt="Editorial shot 2" 
              width={400} 
              height={200} 
              style={{ width: '100%', height: '200px', objectFit: 'cover' }} 
            />
          </RevealOnScroll>
          <RevealOnScroll delay={0.3} className="exp-img">
            <Image 
              src="/images/experience-3.jpg" 
              alt="Editorial shot 3" 
              width={400} 
              height={200} 
              style={{ width: '100%', height: '200px', objectFit: 'cover' }} 
            />
          </RevealOnScroll>
        </div>
        
        <RevealOnScroll direction="left" className="exp-text">
          <div className="section-label">Shop The Experience</div>
          <h2 className="serif-heading">Premium footwear, minus the premium friction.</h2>
          <p>
            We believe buying heels should be as joyful as wearing them. We've optimized every touchpoint to give you a flawless experience from the moment you click 'Shop'.
          </p>
          <ul className="exp-steps">
            <li>
              <div className="step-num">1</div>
              <div>
                <strong style={{ color: 'var(--green)', display: 'block', marginBottom: '4px' }}>Free express shipping</strong>
                On all orders above ₹1,999. Delivered in beautiful, sustainable packaging.
              </div>
            </li>
            <li>
              <div className="step-num">2</div>
              <div>
                <strong style={{ color: 'var(--green)', display: 'block', marginBottom: '4px' }}>Hassle-free exchanges</strong>
                Size didn't fit? We'll pick it up and deliver the right size within 48 hours. No questions asked.
              </div>
            </li>
            <li>
              <div className="step-num">3</div>
              <div>
                <strong style={{ color: 'var(--green)', display: 'block', marginBottom: '4px' }}>30-Day Comfort Guarantee</strong>
                If they aren't the most comfortable heels you've worn, send them back for a full refund.
              </div>
            </li>
          </ul>
          <Link href="/products" className="btn-primary" style={{ marginTop: '2rem' }}>
            Shop The Collection
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
