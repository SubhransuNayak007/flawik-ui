import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CultGridBeam — architectural grid traversed by travelling blue light beams.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultGridBeam() {
  const reduceMotion = useReducedMotion();
  return (
    <div
      className="relative flex h-44 w-full max-w-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
      style={{
        backgroundImage: 'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }}
    >
      <motion.span
        aria-hidden="true"
        animate={reduceMotion ? undefined : { x: ['-100%', '220%'] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: 'linear' }}
        className="absolute top-[72px] h-[2px] w-24 bg-gradient-to-r from-transparent via-[var(--component-accent)] to-transparent"
      />
      <span className="relative z-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-[14px] font-semibold text-[var(--text-primary)]">
        Grid Beam
      </span>
    </div>
  );
}
