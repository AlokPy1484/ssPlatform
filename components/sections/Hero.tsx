'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import Link from 'next/link';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll();
  
  // Create a transform that scrubs from 0 to 1 as the user scrolls
  // (adjust the output range based on video length or leave as 0-1 and scale manually)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (videoRef.current && videoRef.current.duration) {
      // Scrub the first 25% of scroll through the whole video, or map directly 0-1 to 0-duration
      videoRef.current.currentTime = latest * videoRef.current.duration;
    }
  });

  return (
    <section id="hero">
      <div className="hero-bg-container">
        <video 
          ref={videoRef}
          className="hero-video"
          src="/hero-video.mp4"
          muted 
          playsInline
          // Pause it so Framer Motion controls the playhead via currentTime
          autoPlay={false}
        />
        <div className="hero-gradient"></div>
      </div>

      <div className="hero-content">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
          className="hero-eyebrow"
        >
          Pune's Newest Footwear Label · Est. 2025
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: 'easeOut' }}
          className="hero-title serif-heading"
        >
          Beauty Is<br /><em>Not Pain.</em>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
          className="hero-sub"
        >
          Timeless heels. Trendy styles. Under ₹3,000.<br />
          Designed by women who refused to compromise.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: 'easeOut' }}
          className="hero-buttons"
        >
          <Link href="/products" className="btn-primary">Explore Collection</Link>
          <Link href="#philosophy" className="btn-ghost">Our Story</Link>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4, ease: 'easeOut' }}
        className="hero-scroll"
      >
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </motion.div>
    </section>
  );
}
