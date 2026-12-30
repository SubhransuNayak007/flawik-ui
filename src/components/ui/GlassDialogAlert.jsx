import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { RotateCcw, Trash2 } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassDialogAlert — confirm-style liquid glass alert dialog with icon badge,
 * Cancel-first focus, and "Don't ask again" suppression checkbox.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassDialogAlert({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [emptied, setEmptied] = useState(false);
  const [suppress, setSuppress] = useState(false);

  const handleEmptyClick = () => {
    if (suppress) {
      setEmptied(true);
      return;
    }
    setOpen(true);
  };

  const confirm = () => {
    setEmptied(true);
    setOpen(false);
  };

  return (
    <div className={`relative flex min-h-[260px] w-full max-w-[400px] items-center justify-center rounded-3xl ${className}`}>
      {emptied ? (
        <button
          type="button"
          onClick={() => setEmptied(false)}
          className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-5 text-[13px] font-semibold text-[var(--text-primary)] backdrop-blur-xl shadow-md ${FOCUS}`}
        >
          <RotateCcw className="h-4 w-4" />
          Put them back
        </button>
      ) : (
        <button
          type="button"
          onClick={handleEmptyClick}
          className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-5 text-[13px] font-semibold text-[var(--text-primary)] backdrop-blur-xl shadow-md ${FOCUS}`}
        >
          <Trash2 className="h-4 w-4" />
          Empty Trash
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center rounded-3xl bg-[#0A0A0A]/35 p-4 backdrop-blur-xs"
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="gd-alert-title"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              className="w-full max-w-[300px] rounded-[28px] border border-[var(--border-strong)] bg-[var(--surface)]/92 p-5 shadow-2xl backdrop-blur-2xl"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--sunken)] text-[var(--text-primary)]">
                <Trash2 className="h-5 w-5" />
              </span>
              <h3 id="gd-alert-title" className="mt-3 text-[16px] font-semibold text-[var(--text-primary)]">
                Empty the trash?
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                Three boards will be deleted for good. You cannot undo this.
              </p>

              <label className="mt-3 flex cursor-pointer items-center gap-2 text-[12px] text-[var(--text-secondary)]">
                <input
                  type="checkbox"
                  checked={suppress}
                  onChange={(e) => setSuppress(e.target.checked)}
                  className={`h-3.5 w-3.5 rounded accent-[var(--component-accent,#007aff)] ${FOCUS}`}
                />
                Don&apos;t ask again
              </label>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  autoFocus
                  onClick={() => setOpen(false)}
                  className={`h-10 cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--sunken)] text-[13px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirm}
                  className={`h-10 cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] text-[13px] font-semibold text-white ${FOCUS}`}
                >
                  Empty Trash
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
