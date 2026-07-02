import { marqueeItems } from '@/lib/data';
import { FaLeaf, FaStar, FaCircle } from 'react-icons/fa';

export function MarqueeBand() {
  const getIcon = (index: number) => {
    switch (index % 3) {
      case 0: return <FaLeaf className="marquee-icon" />;
      case 1: return <FaStar className="marquee-icon" />;
      case 2: return <FaCircle className="marquee-icon" />;
      default: return null;
    }
  };

  return (
    <div className="marquee-band">
      <div className="marquee-inner">
        {[...marqueeItems, ...marqueeItems].map((item, i) => (
          <span key={i}>
            {item} {getIcon(i)}
          </span>
        ))}
      </div>
    </div>
  );
}
