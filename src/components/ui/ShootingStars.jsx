import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * ShootingStars — twinkling starfield backdrop with smooth diagonal
 * monochrome star trails. Adapted from codse/animata (MIT).
 */
export default function ShootingStars({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const dots = Array.from({ length: 28 }, (_, i) => ({
    x: (i * 41) % 100,
    y: (i * 29) % 100,
    s: (i % 3) + 1.5,
  }));

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#0A0A0A] ${className}`}>
      {dots.map((d, i) => (
        <span
          key={i}
          style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s }}
          className="absolute rounded-full bg-white/45"
        />
      ))}
      {!reduceMotion && [0, 1.8, 3.6].map((delay, i) => (
        <motion.span
          key={`st-${i}`}
          initial={{ x: '-10%', y: `${15 + i * 24}%`, opacity: 0 }}
          animate={{ x: '115%', y: `${35 + i * 24}%`, opacity: [0, 1, 0] }}
          transition={{ duration: 2.4, delay, repeat: Infinity, repeatDelay: 2.2, ease: 'linear' }}
          className="absolute h-px w-24 rotate-[12deg] bg-gradient-to-l from-white via-[var(--component-accent,#4da3ff)] to-transparent"
        />
      ))}
    </div>
  );
}
