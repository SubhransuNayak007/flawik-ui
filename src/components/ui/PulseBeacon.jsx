import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * PulseBeacon — concentric blue radar pulse loader anchored around a crisp center core.
 * Adapted from michellesijiama/atomicmotion-ui (MIT).
 */
export default function PulseBeacon({ label = 'Listening' }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex h-20 w-20 items-center justify-center">
        {[0, 0.7].map((delay) => (
          <motion.span
            key={delay}
            aria-hidden="true"
            animate={reduceMotion ? undefined : { scale: [0.6, 2.2], opacity: [0.55, 0] }}
            transition={{ repeat: Infinity, duration: 2.1, delay, ease: 'easeOut' }}
            className="absolute h-8 w-8 rounded-full border-2 border-[var(--component-accent)]"
          />
        ))}
        <span className="relative z-10 h-5 w-5 rounded-full bg-[var(--component-accent-fill)] shadow-sm" />
      </div>
      <span className="text-[13px] font-semibold text-[var(--text-primary)]">{label}</span>
    </div>
  );
}
