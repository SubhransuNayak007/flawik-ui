import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const LOGS = ['MISO +12', 'NORI +8', 'OAT +15', 'CLOVER +4', 'PEBBLE +11'];

/**
 * KiboTicker — clean scrolling monochrome data ticker band.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboTicker() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="w-full max-w-[380px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2.5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
        className="flex w-max gap-5 font-mono text-[12px] font-semibold"
      >
        {[...LOGS, ...LOGS].map((item, i) => (
          <span key={i} className={i % 2 === 0 ? 'text-[var(--text-primary)]' : 'text-[var(--component-accent)]'}>
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
