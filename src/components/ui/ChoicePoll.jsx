import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';

/**
 * ChoicePoll — interactive poll card with live animated percentage bars.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function ChoicePoll({ question = 'Best nap location?', options = [], className = '' }) {
  const [votes, setVotes] = useState(() => options.map((o) => o.votes));
  const [picked, setPicked] = useState(-1);
  const reduceMotion = useReducedMotion();
  const total = votes.reduce((s, n) => s + n, 0) || 1;

  const vote = (idx) => {
    setVotes((prev) =>
      prev.map((count, i) => {
        if (i === idx && i !== picked) return count + 1;
        if (i === picked && i !== idx) return Math.max(0, count - 1);
        return count;
      })
    );
    setPicked(idx);
  };

  return (
    <div className={`w-full max-w-[380px] rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.28)] ${className}`}>
      <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">{question}</h3>
      <div className="mt-4 flex flex-col gap-2">
        {options.map((opt, idx) => {
          const pct = picked >= 0 ? Math.round((votes[idx] / total) * 100) : 0;
          const active = idx === picked;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => vote(idx)}
              aria-pressed={active}
              className={`relative flex w-full cursor-pointer items-center justify-between overflow-hidden rounded-2xl border px-4 py-3 text-left text-[13.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                active ? 'border-[var(--component-accent,#007aff)]' : 'border-[var(--border)] hover:border-[var(--border-strong)]'
              }`}
            >
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ scaleX: picked >= 0 ? pct / 100 : 0 }}
                transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 30 }}
                className={`pointer-events-none absolute inset-0 origin-left ${
                  active ? 'bg-[var(--component-accent,#007aff)]/16' : 'bg-[var(--elevated)]'
                }`}
              />
              <span className="relative z-10 flex items-center gap-2 text-[var(--text-primary)]">
                {active && <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" />}
                {opt.label}
              </span>
              {picked >= 0 && (
                <span className="relative z-10 font-mono text-[12px] font-semibold tabular-nums text-[var(--text-secondary)]">
                  {pct}%
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
