import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const MARKS = ['MISO', 'NORI', 'OAT', 'CLOVER', 'PEBBLE', 'BISCUIT'];

/**
 * CultLogoCarousel — monochrome wordmark strip cycling quietly with edge masks.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultLogoCarousel() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="w-full max-w-[380px] overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <motion.div
        animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
        className="flex w-max items-center gap-8 font-mono text-[15px] font-semibold tracking-widest text-[var(--text-secondary)]"
      >
        {[...MARKS, ...MARKS].map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </motion.div>
    </div>
  );
}
