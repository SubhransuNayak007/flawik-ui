import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bookmark, Check, Copy, Plus, Share2, X } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultFamilyButton — tactile expanding action pill morphing smoothly from a
 * compact trigger into an inline multi-action drawer with confirmation feedback.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultFamilyButton({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState('');

  const fire = (label) => {
    setDone(label);
    setTimeout(() => {
      setDone('');
      setOpen(false);
    }, 950);
  };

  return (
    <div className={`flex min-h-[210px] w-full max-w-[320px] flex-col items-center justify-end pb-4 ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        {open ? (
          <motion.div
            key="tray"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 6, transition: { duration: 0.12 } }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="w-[248px] rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-[12px] font-semibold text-[var(--text-primary)]">
                {done ? done : 'Quick actions'}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close action tray"
                className={`flex h-6 w-6 items-center justify-center rounded-full bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] ${FOCUS}`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {done ? (
              <div className="flex items-center justify-center gap-2 rounded-2xl bg-[var(--component-accent)]/12 py-5 text-[13px] font-semibold text-[var(--component-accent)]">
                <Check className="h-4 w-4" />
                Done
              </div>
            ) : (
              <div className="space-y-1.5">
                {[
                  { id: 'save', label: 'Save specimen', icon: Bookmark },
                  { id: 'copy', label: 'Copy recipe', icon: Copy },
                  { id: 'share', label: 'Share link', icon: Share2 },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => fire(`${label} complete`)}
                    className={`flex w-full items-center gap-2.5 rounded-2xl bg-[var(--sunken)] px-3 py-2.5 text-left text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--component-accent)] hover:text-white ${FOCUS}`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.button
            key="trigger"
            type="button"
            onClick={() => setOpen(true)}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, transition: { duration: 0.1 } }}
            transition={{ type: 'spring', stiffness: 460, damping: 30 }}
            className={`flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-[13px] font-semibold text-[var(--accent-contrast)] shadow-xl transition-transform active:scale-95 ${FOCUS}`}
          >
            <Plus className="h-4 w-4" />
            Actions
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
