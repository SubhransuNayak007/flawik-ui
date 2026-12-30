import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, MessageSquarePlus, X } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutMorphPopover — compact button morphing smoothly into an inline note
 * popover composer with saved feedback state.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutMorphPopover({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    setSaved(note.trim());
    setNote('');
    setOpen(false);
  };

  return (
    <div className={`flex min-h-[190px] w-full max-w-[340px] flex-col items-center justify-center gap-3 ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        {!open ? (
          <motion.button
            key="btn"
            type="button"
            onClick={() => setOpen(true)}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, transition: { duration: 0.1 } }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className={`flex items-center gap-2 rounded-full bg-[var(--component-accent-fill)] px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg ${FOCUS}`}
          >
            <MessageSquarePlus className="h-4 w-4" />
            Add note
          </motion.button>
        ) : (
          <motion.form
            key="pop"
            onSubmit={submit}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, transition: { duration: 0.1 } }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-3.5 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[var(--text-primary)]">Quick note</span>
              <button
                type="button"
                aria-label="Close popover"
                onClick={() => setOpen(false)}
                className={`text-[var(--text-subtle)] hover:text-[var(--text-primary)] ${FOCUS}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write a note about this specimen..."
              aria-label="Note text"
              className={`w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] ${FOCUS}`}
            />
            <button
              type="submit"
              className={`mt-2 w-full rounded-xl bg-[var(--component-accent-fill)] py-1.5 text-[12px] font-semibold text-white ${FOCUS}`}
            >
              Save note
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {saved && !open && (
        <p className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11px] text-[var(--text-secondary)]">
          <Check className="h-3 w-3 text-[var(--component-accent)]" />
          Saved: &ldquo;{saved}&rdquo;
        </p>
      )}
    </div>
  );
}
