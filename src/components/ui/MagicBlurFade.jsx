import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * MagicBlurFade — crisp staggered blur-to-focus entrance reveal container.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicBlurFade() {
  const [tick, setTick] = useState(0);
  const reduceMotion = useReducedMotion();
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        key={tick}
        initial={reduceMotion ? false : { opacity: 0, y: 12, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="w-[290px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center shadow-sm"
      >
        <p className="text-[17px] font-semibold text-[var(--text-primary)]">Blur Fade Reveal</p>
        <p className="mt-1 text-[12px] text-[var(--text-secondary)]">Smooth optical focus settle</p>
      </motion.div>
      <button type="button" onClick={() => setTick((n) => n + 1)} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[12px] font-semibold text-[var(--text-primary)]">
        Replay
      </button>
    </div>
  );
}
