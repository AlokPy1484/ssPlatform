import { comfortFeatures } from '@/lib/data';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { FaLayerGroup, FaShoePrints, FaGripLines, FaExpandArrowsAlt } from 'react-icons/fa';

export function ComfortSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FaLayerGroup': return <FaLayerGroup className="feature-icon-svg" />;
      case 'FaShoePrints': return <FaShoePrints className="feature-icon-svg" />;
      case 'FaGripLines': return <FaGripLines className="feature-icon-svg" />;
      case 'FaExpandArrowsAlt': return <FaExpandArrowsAlt className="feature-icon-svg" />;
      default: return null;
    }
  };

  return (
    <section id="comfort">
      <div className="comfort-inner">
        <RevealOnScroll direction="left" className="comfort-text">
          <div className="section-label">The Comfort Architecture</div>
          <h2 className="serif-heading">Engineering the 12-hour heel.</h2>
          <p>
            We spent eight months working with podiatrists and shoemakers to completely redesign the architecture of a high heel. It's not magic, it's just better engineering.
          </p>
          <div className="comfort-quote">
            <p>"I wore these to a wedding, danced for three hours, and completely forgot I was wearing heels. Unbelievable."</p>
            <cite>— Vogue India</cite>
          </div>
        </RevealOnScroll>
        
        <div className="comfort-features">
          {comfortFeatures.map((feature, i) => (
            <RevealOnScroll key={feature.title} direction="right" delay={i * 0.15} className="feature-item">
              {getIcon(feature.icon)}
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
