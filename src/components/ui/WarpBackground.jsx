import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * WarpBackground — CSS 3D perspective corridor with gently drifting luminous guide lines.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function WarpBackground({ children, className = '' }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-[var(--border)] bg-neutral-950 ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ perspective: '240px' }}>
        <motion.div
          animate={reduceMotion ? undefined : { y: ['0%', '20%'] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: 'linear' }}
          style={{
            transform: 'rotateX(62deg)',
            transformOrigin: 'center bottom',
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(77,163,255,0.22) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
          className="absolute inset-x-[-40%] -top-[60%] bottom-0"
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
