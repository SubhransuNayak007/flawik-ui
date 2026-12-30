import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

/**
 * ExpandableCard — compact summary card smoothly revealing rich details on toggle.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function ExpandableCard({ title = 'Miso', subtitle = 'Afternoon sunbeam', details = '', className = '' }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className={`w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xs ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{title}</h3>
          <p className="text-[12px] text-[var(--text-secondary)]">{subtitle}</p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Collapse card' : 'Expand card'}
          onClick={() => setOpen((v) => !v)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
        >
          {open ? <Minus className="h-3.5 w-3.5" aria-hidden="true" /> : <Plus className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-3 border-t border-[var(--border)] pt-3 text-[13px] leading-relaxed text-[var(--text-secondary)]"
          >
            {details}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
