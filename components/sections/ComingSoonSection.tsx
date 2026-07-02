'use client';

import { useState } from 'react';
import { comingSoonItems } from '@/lib/data';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { useToast } from '@/components/ui/ToastProvider';
import { FaLock } from 'react-icons/fa';
import Image from 'next/image';

export function ComingSoonSection() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email');
      return;
    }
    showToast(`✓ You're on the list! We'll notify ${email}`);
    setEmail('');
  };

  return (
    <section id="coming-soon">
      <RevealOnScroll>
        <div className="section-label">Sneak Peek</div>
        <h2 className="serif-heading">Good things are coming.</h2>
        <p>
          We're constantly working on new silhouettes that blend our signature comfort with fresh designs. Sign up to get VIP early access 24 hours before we drop.
        </p>
        
        <form className="notify-form" onSubmit={handleNotify}>
          <input 
            type="email" 
            placeholder="Enter your email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <button type="submit">Notify Me</button>
        </form>
      </RevealOnScroll>
      
      <div className="coming-cards">
        {comingSoonItems.map((item, i) => (
          <RevealOnScroll key={item.title} delay={i * 0.15} className="coming-card">
            <div className="coming-thumb">
              <Image 
                src={item.image} 
                alt={item.alt} 
                width={400} 
                height={500} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
              <div className="coming-lock">
                <FaLock className="coming-lock-icon" />
                <span>Members Only</span>
              </div>
            </div>
            <div className="coming-info">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="notify-tag">Waitlist Open</div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
