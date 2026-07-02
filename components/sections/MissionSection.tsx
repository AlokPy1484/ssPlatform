import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import Image from 'next/image';

export function MissionSection() {
  return (
    <section id="mission">
      <RevealOnScroll direction="left" className="mission-img-wrap">
        <Image
          src="/images/mission.jpg"
          alt="Woman in heels editorial"
          width={600}
          height={580}
          style={{ width: '100%', height: '580px', objectFit: 'cover' }}
        />
        <div className="mission-badge">
          <strong>₹3K</strong>
          Under<br />Every Time
        </div>
      </RevealOnScroll>
      
      <RevealOnScroll direction="right" className="mission-text">
        <div className="section-label">Our Origin Story</div>
        <h2 className="serif-heading">
          Born from a <em>real problem,</em><br />built for every woman
        </h2>
        <p>
          We were two roommates at SIBM Pune — Yatee and Mushkan — spending hours searching for heels that were stylish <em>and</em> comfortable <em>and</em> affordable. The search always ended the same way: compromise.
        </p>
        <p>
          Either the heel looked beautiful but hurt after five minutes. Or it was comfortable but looked dated. Or it was on-trend but cost a fortune.
        </p>
        <p>
          So we decided to build what we couldn't find. Sole Sisters is our answer — heels that are timeless enough to wear for years, trendy enough to turn heads, durable enough to walk through a full day, and affordable enough that you can actually own more than one pair.
        </p>
        <div className="mission-founders">
          <p>
            <strong>Yatee & Mushkan</strong> — Co-founders, Sole Sisters<br />
            Students, SIBM Pune · Women who refused to choose between comfort and style.
          </p>
        </div>
      </RevealOnScroll>
    </section>
  );
}
