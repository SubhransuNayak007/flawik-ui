import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CultSquiggleArrow — hand-drawn style curved SVG pointer arrow with animated stroke draw.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultSquiggleArrow({
  accent = true,
  className = '',
}) {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 180 72"
      fill="none"
      aria-hidden="true"
      className={`h-16 w-40 ${
        accent ? 'text-[var(--component-accent,#007AFF)]' : 'text-[var(--text-primary)]'
      } ${className}`}
    >
      <motion.path
        d="M12 52 C 42 18, 72 60, 108 26 C 128 8, 146 24, 164 34"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={reduced ? undefined : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />
      <path
        d="M154 22 L166 35 L150 40"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
