import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquarePlus, X } from 'lucide-react';

/**
 * CultMorphSurface — compact feedback trigger that morphs smoothly into
 * a floating note composer sheet and collapses after submission.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultMorphSurface({ className = '' }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    setSent(true);
    setNote('');
    setTimeout(() => {
      setSent(false);
      setOpen(false);
    }, 900);
  };

  return (
    <div className={`flex min-h-[160px] w-full max-w-[330px] items-center justify-center ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        {!open ? (
          <motion.button
            key="trigger"
            layout
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] shadow-[0_10px_28px_-16px_rgba(0,0,0,0.3)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <MessageSquarePlus className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
            Leave a note
          </motion.button>
        ) : (
          <motion.form
            key="panel"
            layout
            onSubmit={submit}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.36)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] font-semibold text-[var(--text-primary)]">Library note</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close note"
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <textarea
              autoFocus
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write feedback about a widget..."
              aria-label="Feedback message"
              className="mt-2.5 w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-2.5 text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            />
            <div className="mt-2.5 flex justify-end">
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] px-4 py-1.5 text-[12px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                {sent ? 'Saved' : 'Send'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
