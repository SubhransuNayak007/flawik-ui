import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * VoiceBloom — reactive audio equalizer bloom for voice agent interfaces.
 * Adapted from michellesijiama/atomicmotion-ui (MIT).
 */
export default function VoiceBloom({ active = true, bars = 7, className = '' }) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="status"
      aria-label={active ? 'Listening' : 'Idle'}
      className={`inline-flex h-16 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 shadow-[0_14px_32px_-16px_rgba(0,0,0,0.35)] ${className}`}
    >
      {Array.from({ length: bars }, (_, i) => {
        const peak = [0.45, 0.72, 0.95, 1, 0.86, 0.68, 0.42][i % 7];
        return (
          <motion.span
            key={i}
            aria-hidden="true"
            animate={!reduceMotion && active ? { scaleY: [0.25, peak, 0.35] } : { scaleY: 0.25 }}
            transition={{
              duration: 0.9 + (i % 3) * 0.2,
              repeat: Infinity,
              repeatType: 'reverse',
              delay: i * 0.08,
              ease: 'easeInOut',
            }}
            className="h-9 w-1.5 origin-center rounded-full bg-[var(--component-accent,#007aff)]"
          />
        );
      })}
    </div>
  );
}
