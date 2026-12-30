import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bell, Check, X } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultHaloToast — triggerable notification toast with soft blue halo and
 * inline Dismiss control.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultHaloToast({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  return (
    <div className={`flex min-h-[150px] w-full max-w-[380px] flex-col items-center justify-center gap-4 ${className}`}>
      <AnimatePresence mode="popLayout">
        {visible && (
          <motion.div
            key="toast"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, transition: { duration: 0.12 } }}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--component-accent)]/45 bg-[var(--surface)] px-4 py-3 shadow-[0_0_24px_rgba(0,122,255,0.22)]"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--component-accent)]/12 text-[var(--component-accent)]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[12px] font-semibold text-[var(--text-primary)]">518 components live</p>
                <p className="text-[11px] text-[var(--text-secondary)]">Monochrome gate passed</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Dismiss toast"
              className={`text-[var(--text-subtle)] hover:text-[var(--text-primary)] ${FOCUS}`}
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {!visible && (
        <button
          type="button"
          onClick={() => setVisible(true)}
          className={`flex items-center gap-1.5 rounded-full bg-[var(--component-accent-fill)] px-4 py-2 text-[12px] font-semibold text-white ${FOCUS}`}
        >
          <Bell className="h-3.5 w-3.5" />
          Show toast
        </button>
      )}
    </div>
  );
}
