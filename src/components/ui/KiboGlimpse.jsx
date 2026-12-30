import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * KiboGlimpse — inline link revealing a crisp preview popover card on hover or focus.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboGlimpse() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative inline-flex flex-col items-center">
      <button
        type="button"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
        className="text-[15px] font-semibold text-[var(--component-accent)] underline decoration-[var(--component-accent)]/40 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent)]"
      >
        flawik.ui/styles
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="mt-2.5 w-[240px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-left shadow-xl"
          >
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">Flawik Styles</p>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">409 measured DESIGN.md guides with live screenshots and tokens.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
