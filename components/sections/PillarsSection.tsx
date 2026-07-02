import { pillars } from '@/lib/data';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { FaHeart, FaGem, FaShieldAlt, FaTag } from 'react-icons/fa';

export function PillarsSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FaHeart': return <FaHeart className="pillar-icon-svg" />;
      case 'FaGem': return <FaGem className="pillar-icon-svg" />;
      case 'FaShieldAlt': return <FaShieldAlt className="pillar-icon-svg" />;
      case 'FaTag': return <FaTag className="pillar-icon-svg" />;
      default: return null;
    }
  };

  return (
    <section id="pillars">
      <div className="pillars-inner">
        <div className="section-label">The Sole Sisters Promise</div>
        <RevealOnScroll>
          <h2 className="serif-heading">Four things we will never compromise on</h2>
        </RevealOnScroll>
        <div className="pillars-grid">
          {pillars.map((pillar, i) => (
            <RevealOnScroll key={pillar.title} delay={i * 0.1} className="pillar-card">
              <div className="pillar-icon">
                {getIcon(pillar.icon)}
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
