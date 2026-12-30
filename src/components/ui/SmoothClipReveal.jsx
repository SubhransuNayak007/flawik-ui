import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * SmoothClipReveal — crisp expanding circle clip-path reveal card.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothClipReveal() {
  const [open, setOpen] = useState(true);
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        animate={{ clipPath: open ? 'circle(120% at 50% 50%)' : 'circle(18% at 50% 50%)' }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-36 w-[280px] flex-col items-center justify-center rounded-2xl bg-neutral-950 p-5 text-center text-white shadow-lg"
      >
        <p className="text-[12px] font-semibold text-[#4DA3FF]">Clip reveal</p>
        <p className="mt-1 text-[16px] font-semibold">Smooth geometry</p>
      </motion.div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)]"
      >
        {open ? 'Collapse mask' : 'Reveal card'}
      </button>
    </div>
  );
}
