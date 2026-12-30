import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const BADGES = ['Library UI', 'SF Pro', 'Monochrome', 'Blue Accent', 'Accessible', 'Zero Bloat'];

/**
 * KiboMarquee — seamless horizontal marquee strip displaying crisp pill badges.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboMarquee() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="w-full max-w-[390px] overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <motion.div
        animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
        className="flex w-max gap-2.5"
      >
        {[...BADGES, ...BADGES].map((b, i) => (
          <span
            key={i}
            className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)]"
          >
            {b}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
