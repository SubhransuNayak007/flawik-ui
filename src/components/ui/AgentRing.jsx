import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AgentRing — orbiting reactive AI status ring with smooth pulsing glow.
 * Adapted from michellesijiama/atomicmotion-ui (MIT).
 */
export default function AgentRing({ active = true, size = 128, className = '' }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`relative grid place-items-center ${className}`} style={{ width: size, height: size }}>
      <motion.span
        aria-hidden="true"
        animate={!reduceMotion && active ? { rotate: 360 } : { rotate: 0 }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, var(--component-accent,#007aff) 0deg, var(--text-primary) 120deg, transparent 220deg, var(--component-accent,#007aff) 360deg)',
          WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 8px), #000 calc(100% - 7px))',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 8px), #000 calc(100% - 7px))',
        }}
      />
      <motion.span
        aria-hidden="true"
        animate={!reduceMotion && active ? { scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] } : { scale: 1, opacity: 0.7 }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="h-10 w-10 rounded-full bg-[var(--component-accent,#007aff)]/20 border border-[var(--component-accent,#007aff)]"
      />
    </div>
  );
}
