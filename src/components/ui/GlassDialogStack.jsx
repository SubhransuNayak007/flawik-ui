import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FileEdit } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassDialogStack — three-action stacked liquid glass alert dialog ordering
 * primary (Save), secondary destructive (Don't Save), and Cancel vertically.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassDialogStack({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [result, setResult] = useState('');

  const decide = (msg) => {
    setResult(msg);
    setOpen(false);
  };

  return (
    <div className={`relative flex min-h-[290px] w-full max-w-[400px] items-center justify-center rounded-3xl ${className}`}>
      <button
        type="button"
        onClick={() => { setResult(''); setOpen(true); }}
        className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-5 text-[13px] font-semibold text-[var(--text-primary)] backdrop-blur-xl shadow-md ${FOCUS}`}
      >
        <FileEdit className="h-4 w-4" />
        {result || 'Close Draft'}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="stack-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center rounded-3xl bg-[#0A0A0A]/35 p-4 backdrop-blur-xs"
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="gd-stack-title"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              className="w-full max-w-[292px] rounded-[28px] border border-[var(--border-strong)] bg-[var(--surface)]/92 p-5 text-center shadow-2xl backdrop-blur-2xl"
            >
              <h3 id="gd-stack-title" className="text-[16px] font-semibold leading-snug text-[var(--text-primary)]">
                Save changes to &ldquo;Catnap Notes&rdquo;?
              </h3>
              <p className="mt-1.5 text-[12px] text-[var(--text-secondary)]">
                If you do not save, your edits will be lost.
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => decide('Saved and closed')}
                  className={`h-10 cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] text-[13px] font-semibold text-white ${FOCUS}`}
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => decide('Closed without saving')}
                  className={`h-10 cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] ${FOCUS}`}
                >
                  Don&apos;t Save
                </button>
                <button
                  type="button"
                  onClick={() => decide('')}
                  className={`h-10 cursor-pointer rounded-full bg-[var(--sunken)] text-[13px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] ${FOCUS}`}
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
