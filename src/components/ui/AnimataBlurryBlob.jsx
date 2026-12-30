import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimataBlurryBlob — ambient soft drifting monochrome & blue gradient orbs.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataBlurryBlob() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative flex h-44 w-full max-w-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { x: [-20, 20, -20], y: [-10, 12, -10] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="absolute h-28 w-28 rounded-full bg-[var(--component-accent)]/35 blur-2xl"
      />
      <span className="relative z-10 text-[16px] font-semibold text-[var(--text-primary)]">Ambient Blob</span>
    </div>
  );
}
