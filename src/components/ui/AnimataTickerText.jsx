import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimataTickerText — large architectural display counter rolling cleanly across digits.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataTickerText({ label = '3,464 ELEMENTS' }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="w-full max-w-[380px] overflow-hidden border-y border-[var(--border)] py-3">
      <motion.div
        animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
        className="flex w-max gap-10 whitespace-nowrap font-mono text-[22px] font-semibold text-[var(--text-primary)]"
      >
        <span>{label}</span>
        <span className="text-[var(--component-accent)]">PURE MONOCHROME</span>
        <span>{label}</span>
        <span className="text-[var(--component-accent)]">PURE MONOCHROME</span>
      </motion.div>
    </div>
  );
}
