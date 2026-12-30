import React, { useState } from 'react';
import { ChevronUp } from 'lucide-react';

/**
 * FeatureVoting — compact roadmap upvote list with active blue toggle feedback.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function FeatureVoting({ initialItems = [], className = '' }) {
  const [items, setItems] = useState(initialItems);

  const toggleVote = (id) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, voted: !item.voted, votes: item.votes + (item.voted ? -1 : 1) }
            : item
        )
        .sort((a, b) => b.votes - a.votes)
    );
  };

  return (
    <div className={`w-full divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      {items.map((item) => (
        <div key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">{item.title}</p>
            <p className="text-[12px] text-[var(--text-secondary)]">{item.desc}</p>
          </div>
          <button
            type="button"
            aria-pressed={item.voted}
            onClick={() => toggleVote(item.id)}
            className={`flex min-w-[52px] flex-col items-center rounded-xl border px-2 py-1.5 text-[12px] font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              item.voted
                ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/12 text-[var(--component-accent)]'
                : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            {item.votes}
          </button>
        </div>
      ))}
    </div>
  );
}
