import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

/**
 * MotionDisclosure — minimal expandable disclosure trigger revealing secondary details.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function MotionDisclosure({ label = 'Show details', children, defaultOpen = false, className = '' }) {
  const [open, setOpen] = useState(defaultOpen);
  const reduceMotion = useReducedMotion();

  return (
    <div className={`w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-left text-[14px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
      >
        <span>{label}</span>
        <motion.span
          animate={{ rotate: open ? 90 : 0 }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 30 }}
          className="text-[var(--text-secondary)]"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 border-t border-[var(--border)] pt-3 text-[13px] leading-relaxed text-[var(--text-secondary)]"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
