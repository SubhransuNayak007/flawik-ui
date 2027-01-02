import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CultIllustrationCursor — animated multiplayer pointer badge in monochrome + blue.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultIllustrationCursor({
  name = 'Moon Cat',
  className = '',
}) {
  const reduced = useReducedMotion();

  return (
    <div
      className={`relative flex h-36 w-full max-w-[300px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <div className="rounded-xl border border-dashed border-[var(--border-strong)] px-4 py-2 text-[12px] text-[var(--text-secondary)]">
        Canvas Selection
      </div>
      <motion.div
        aria-hidden="true"
        animate={reduced ? undefined : { x: [-18, 22, -18], y: [-10, 12, -10] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute flex items-start gap-1"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M2 2L6.5 14L8.5 8.5L14 6.5L2 2Z"
            fill="var(--component-accent,#007AFF)"
            stroke="white"
            strokeWidth="1.2"
          />
        </svg>
        <span className="mt-2 rounded-full bg-[var(--component-accent-fill,#0071EB)] px-2 py-0.5 text-[10.5px] font-semibold text-white shadow-xs">
          {name}
        </span>
      </motion.div>
    </div>
  );
}
