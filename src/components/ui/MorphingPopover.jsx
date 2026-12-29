import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, X } from 'lucide-react';

/**
 * MorphingPopover — trigger button that springs open into a compact contextual note popover.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function MorphingPopover({ triggerLabel = 'Add note', onSubmit }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const reduceMotion = useReducedMotion();

  const submit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmit?.(trimmed);
    setText('');
    setOpen(false);
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        {!open ? (
          <motion.button
            key="trigger"
            type="button"
            onClick={() => setOpen(true)}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] shadow-xs hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
          >
            <Plus className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />
            {triggerLabel}
          </motion.button>
        ) : (
          <motion.form
            key="popover"
            onSubmit={submit}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 4 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="w-[260px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-lg"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[var(--text-primary)]">Quick note</span>
              <button
                type="button"
                aria-label="Close popover"
                onClick={() => setOpen(false)}
                className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={2}
              autoFocus
              placeholder="Write a note for the cat sitter..."
              className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-2 text-[13px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)] focus:border-[var(--component-accent)]"
            />
            <div className="mt-2 flex justify-end">
              <button
                type="submit"
                disabled={!text.trim()}
                className="rounded-lg bg-[var(--component-accent-fill)] px-3 py-1 text-[12px] font-semibold text-white disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
              >
                Save
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
