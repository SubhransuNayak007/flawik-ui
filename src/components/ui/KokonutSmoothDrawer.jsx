import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutSmoothDrawer — smooth bottom-sheet drawer springing cleanly inside
 * a contained stage frame with backdrop dim and dismiss control.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutSmoothDrawer({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(true);

  return (
    <div className={`relative flex h-[240px] w-full max-w-[380px] items-center justify-center overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--elevated)] shadow-xl ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`rounded-full bg-[var(--component-accent-fill)] px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm ${FOCUS}`}
      >
        Open drawer
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close drawer backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-[#0A0A0A]/35"
            />
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { y: '100%' }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { y: '100%', transition: { duration: 0.18 } }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-2xl"
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--border-strong)]" />
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[14px] font-semibold text-[var(--text-primary)]">Specimen details</p>
                  <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">Pure grey surfaces paired with one blue focus accent.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close drawer"
                  className={`flex h-7 w-7 items-center justify-center rounded-full bg-[var(--sunken)] text-[var(--text-primary)] ${FOCUS}`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className={`mt-3 w-full rounded-xl bg-[var(--component-accent-fill)] py-2 text-[12px] font-semibold text-white ${FOCUS}`}
              >
                Done
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
