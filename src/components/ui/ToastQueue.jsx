import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * ToastQueue — interactive monochrome toast launcher stacking dismissible status messages.
 * Adapted from cosscom/ui (MIT).
 */
export default function ToastQueue() {
  const [toasts, setToasts] = useState([{ id: 1, text: 'Copied CSS tokens' }]);
  const reduceMotion = useReducedMotion();

  const push = () => {
    const messages = ['Saved nap note', 'Registry refreshed', 'Switched to dark theme', 'Cat bowl checked'];
    const text = messages[toasts.length % messages.length];
    setToasts((prev) => [{ id: Date.now() + Math.random(), text }, ...prev].slice(0, 3));
  };

  return (
    <div className="flex w-full max-w-[300px] flex-col items-center gap-3">
      <button
        type="button"
        onClick={push}
        className="rounded-xl bg-[var(--component-accent-fill)] px-4 py-2 text-[13px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
      >
        Show toast
      </button>
      <div className="flex w-full flex-col gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={reduceMotion ? false : { opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 shadow-sm"
            >
              <span className="text-[12px] font-semibold text-[var(--text-primary)]">{t.text}</span>
              <button
                type="button"
                aria-label="Dismiss toast"
                onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
