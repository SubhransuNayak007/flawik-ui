import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, RotateCcw, X } from 'lucide-react';

const SUGGESTIONS = [
  { id: 's1', tag: 'Contrast', title: 'Boost subtitle grey step', detail: 'Shift body copy from neutral-400 to neutral-600 for crisp daytime legibility.' },
  { id: 's2', tag: 'Motion', title: 'Switch exit to snappy ease', detail: 'Replace spring exit inside mode="wait" so drawers respond immediately.' },
  { id: 's3', tag: 'Focus', title: 'Verify ring offset contrast', detail: 'Match ring-offset to each enclosing card surface in both light and dark modes.' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultAgentSuggestStack — interactive stacked suggestion deck supporting
 * Accept/Dismiss actions with spring exit and Reset.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultAgentSuggestStack({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [accepted, setAccepted] = useState(0);

  const cur = SUGGESTIONS[idx];

  const act = (keep) => {
    if (keep) setAccepted((a) => a + 1);
    setIdx((i) => i + 1);
  };

  return (
    <div className={`w-full max-w-[380px] rounded-3xl border border-[var(--border)] bg-[var(--elevated)] p-5 shadow-xl ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[14px] font-semibold text-[var(--text-primary)]">Agent Suggestions</p>
        <span className="font-mono text-[11px] tabular-nums text-[var(--component-accent)]">
          {accepted} accepted
        </span>
      </div>

      <div className="relative min-h-[160px]">
        <AnimatePresence mode="popLayout" initial={false}>
          {cur ? (
            <motion.div
              key={cur.id}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -40, transition: { duration: 0.14 } }}
              transition={{ type: 'spring', stiffness: 340, damping: 28 }}
              className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-md"
            >
              <span className="inline-block rounded-full bg-[var(--component-accent)]/12 px-2 py-0.5 text-[10px] font-semibold text-[var(--component-accent)]">
                {cur.tag}
              </span>
              <h3 className="mt-2 text-[15px] font-semibold text-[var(--text-primary)]">{cur.title}</h3>
              <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">{cur.detail}</p>
              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => act(false)}
                  className={`flex flex-1 items-center justify-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] py-2 text-[12px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
                >
                  <X className="h-3.5 w-3.5" />
                  Dismiss
                </button>
                <button
                  type="button"
                  onClick={() => act(true)}
                  className={`flex flex-1 items-center justify-center gap-1 rounded-xl bg-[var(--component-accent-fill)] py-2 text-[12px] font-semibold text-white ${FOCUS}`}
                >
                  <Check className="h-3.5 w-3.5" />
                  Accept
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex min-h-[160px] flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center"
            >
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Queue cleared</p>
              <p className="mt-1 text-[12px] tabular-nums text-[var(--text-secondary)]">
                Accepted {accepted} of {SUGGESTIONS.length} edits.
              </p>
              <button
                type="button"
                onClick={() => { setIdx(0); setAccepted(0); }}
                className={`mt-3 flex items-center gap-1.5 rounded-xl bg-[var(--component-accent-fill)] px-3.5 py-1.5 text-[12px] font-semibold text-white ${FOCUS}`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Review again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
