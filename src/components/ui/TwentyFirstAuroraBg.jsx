import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * TwentyFirstAuroraBg — monochrome & blue flowing aurora backdrop card.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstAuroraBg() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative flex h-44 w-full max-w-[340px] items-center justify-center overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { x: ['-15%', '15%', '-15%'] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        className="absolute -inset-12 blur-2xl"
        style={{ background: 'linear-gradient(120deg, transparent, rgba(0,122,255,0.5), rgba(255,255,255,0.28), transparent)' }}
      />
      <span className="relative z-10 text-[18px] font-semibold text-white">Aurora Surface</span>
    </div>
  );
}
