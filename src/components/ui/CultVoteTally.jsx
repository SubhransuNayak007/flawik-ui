import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const SEED = [
  { id: 'v1', name: 'Interactive Orb Canvas', votes: 64 },
  { id: 'v2', name: 'Kokonut Patch Cable', votes: 58 },
  { id: 'v3', name: 'Smooth Coverflow Carousel', votes: 55 },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultVoteTally — live upvote leaderboard reordering rows smoothly with
 * Framer Motion layout animations as counts change.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultVoteTally({ className = '' }) {
  const [items, setItems] = useState(SEED);
  const [upvoted, setUpvoted] = useState(() => new Set());

  const vote = (id) => {
    const already = upvoted.has(id);
    setUpvoted((prev) => {
      const next = new Set(prev);
      if (already) next.delete(id);
      else next.add(id);
      return next;
    });
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, votes: it.votes + (already ? -1 : 1) } : it))
    );
  };

  const sorted = [...items].sort((a, b) => b.votes - a.votes);

  return (
    <div className={`w-full max-w-[390px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <p className="pb-3 text-[14px] font-semibold text-[var(--text-primary)]">Top voted widgets</p>
      <div className="space-y-2">
        {sorted.map((item, rank) => {
          const active = upvoted.has(item.id);
          return (
            <motion.div
              key={item.id}
              layout
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="font-mono text-[11px] font-semibold text-[var(--text-subtle)]">#{rank + 1}</span>
                <span className="truncate text-[13px] font-semibold text-[var(--text-primary)]">{item.name}</span>
              </div>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => vote(item.id)}
                className={`flex shrink-0 items-center gap-1 rounded-xl border px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums transition-colors ${
                  active
                    ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
                    : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
                } ${FOCUS}`}
              >
                <ArrowUp className="h-3 w-3" />
                {item.votes}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
