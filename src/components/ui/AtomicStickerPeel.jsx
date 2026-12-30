import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AtomicStickerPeel — playful corner-peeling badge reacting smoothly on hover/click.
 * Adapted from michellesijiama/atomicmotion-ui (MIT).
 */
export default function AtomicStickerPeel() {
  const [peeled, setPeeled] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      onMouseEnter={() => setPeeled(true)}
      onMouseLeave={() => setPeeled(false)}
      onClick={() => setPeeled((v) => !v)}
      className="relative h-28 w-28 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent)]"
      aria-label="Peel sticker"
    >
      <div className="absolute inset-0 flex items-center justify-center rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--sunken)] font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
        Miso 04
      </div>
      <motion.div
        animate={reduceMotion ? undefined : { rotate: peeled ? -14 : 0, x: peeled ? -8 : 0, y: peeled ? -10 : 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        className="absolute inset-0 flex items-center justify-center rounded-3xl bg-[var(--component-accent-fill)] text-[14px] font-semibold text-white shadow-lg"
      >
        Peel me
      </motion.div>
    </button>
  );
}
