import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CultIllustrationGlobeVercel — monochrome meridian globe illustration with blue edge nodes.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultIllustrationGlobeVercel({ className = '' }) {
  const reduced = useReducedMotion();

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 160 160" fill="none" aria-hidden="true" className="h-40 w-40">
        <circle cx="80" cy="80" r="60" stroke="var(--border-strong)" strokeWidth="1.5" fill="var(--surface)" />
        <ellipse cx="80" cy="80" rx="28" ry="60" stroke="var(--border)" strokeWidth="1.25" />
        <line x1="20" y1="80" x2="140" y2="80" stroke="var(--border)" strokeWidth="1.25" />
        <line x1="30" y1="50" x2="130" y2="50" stroke="var(--border)" strokeWidth="1" />
        <line x1="30" y1="110" x2="130" y2="110" stroke="var(--border)" strokeWidth="1" />
        <motion.circle
          cx="108"
          cy="50"
          r="5"
          fill="var(--component-accent,#007AFF)"
          animate={reduced ? undefined : { scale: [1, 1.35, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="52" cy="110" r="4" fill="var(--text-primary)" />
      </svg>
    </div>
  );
}
