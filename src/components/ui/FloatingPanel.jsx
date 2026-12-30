import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, X } from 'lucide-react';

/**
 * FloatingPanel — action button floating open into a compact confirmation panel.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function FloatingPanel({ label = 'Log nap', title = 'Record 90 min nap?', onConfirm }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const reduceMotion = useReducedMotion();

  const confirm = () => {
    setDone(true);
    setOpen(false);
    onConfirm?.();
  };

  return (
    <div className="relative flex flex-col items-center gap-2">
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.button
            key="btn"
            type="button"
            onClick={() => { setDone(false); setOpen(true); }}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="rounded-xl bg-[var(--component-accent-fill)] px-4 py-2 text-[13px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
          >
            {done ? 'Nap recorded' : label}
          </motion.button>
        ) : (
          <motion.div
            key="panel"
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            className="w-[240px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-lg"
          >
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">{title}</p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={confirm}
                className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-[var(--component-accent-fill)] py-1.5 text-[12px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Save
              </button>
              <button
                type="button"
                aria-label="Cancel"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
