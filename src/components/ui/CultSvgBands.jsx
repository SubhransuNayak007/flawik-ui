import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CultSvgBands — layered horizontal vector wave bands in monochrome + single blue accent.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultSvgBands({ className = '' }) {
  const reduced = useReducedMotion();

  return (
    <div className={`w-full max-w-[380px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <svg viewBox="0 0 360 120" fill="none" aria-hidden="true" className="w-full h-auto">
        <motion.path
          d="M0 40 Q 90 15 180 40 T 360 40"
          stroke="var(--border-strong)"
          strokeWidth="2"
          animate={reduced ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M0 64 Q 90 90 180 64 T 360 64"
          stroke="var(--component-accent,#007AFF)"
          strokeWidth="2.25"
          animate={reduced ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path d="M0 88 Q 90 66 180 88 T 360 88" stroke="var(--text-primary)" strokeWidth="1.5" strokeOpacity="0.45" />
      </svg>
    </div>
  );
}
