import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';

/**
 * AiReasoningDrawer — collapsible model reasoning trace chip for calm AI UI layouts.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function AiReasoningDrawer() {
  const [open, setOpen] = useState(true);
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-sm">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-left text-[13px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />
          Thought for 1.8s
        </span>
        <ChevronDown className={`h-4 w-4 text-[var(--text-secondary)] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-2.5 border-t border-[var(--border)] pt-2.5 text-[12px] leading-relaxed text-[var(--text-secondary)]"
          >
            Checked windowsill sunlight angles, verified salmon treat balance, and ordered the quietest resting spots first.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
