import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, GitBranch, Plus } from 'lucide-react';

const SEED_BRANCHES = [
  { id: 'b1', label: 'Concise', text: 'Keep the hero on one pure neutral surface with one blue action pill.' },
  { id: 'b2', label: 'Tactile', text: 'Add subtle spring scale feedback on press and instant focus rings on tab.' },
  { id: 'b3', label: 'Editorial', text: 'Pair SF Pro Semibold headlines against calm Regular body copy.' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutAiBranches — branching AI reply explorer letting users step through
 * sibling responses and fork new variants live.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiBranches({ className = '' }) {
  const [branches, setBranches] = useState(SEED_BRANCHES);
  const [idx, setIdx] = useState(0);
  const [draft, setDraft] = useState('');

  const cur = branches[idx];

  const fork = (e) => {
    e.preventDefault();
    const t = draft.trim();
    if (!t) return;
    const next = [...branches, { id: `b-${Date.now()}`, label: `Fork ${branches.length + 1}`, text: t }];
    setBranches(next);
    setIdx(next.length - 1);
    setDraft('');
  };

  return (
    <div className={`w-full max-w-[430px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="mb-3 flex justify-end">
        <div className="rounded-2xl rounded-br-sm bg-[var(--accent)] px-3 py-2 text-[12px] font-semibold text-[var(--accent-contrast)]">
          How should we style the cat library hero?
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3.5">
        <div className="flex items-center justify-between gap-2 pb-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--component-accent)]/12 px-2 py-0.5 text-[11px] font-semibold text-[var(--component-accent)]">
            <GitBranch className="h-3 w-3" />
            {cur.label}
          </span>
          <div className="flex items-center gap-1 font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              aria-label="Previous branch"
              className={`flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] disabled:opacity-40 ${FOCUS}`}
            >
              <ChevronLeft className="h-3 w-3" />
            </button>
            <span className="px-1">{idx + 1}/{branches.length}</span>
            <button
              type="button"
              disabled={idx >= branches.length - 1}
              onClick={() => setIdx((i) => Math.min(branches.length - 1, i + 1))}
              aria-label="Next branch"
              className={`flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] disabled:opacity-40 ${FOCUS}`}
            >
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
        <p className="min-h-[44px] text-[13px] leading-relaxed text-[var(--text-primary)]">{cur.text}</p>
      </div>

      <form onSubmit={fork} className="mt-3 flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add another branch reply..."
          aria-label="New branch reply"
          className={`min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-1.5 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] ${FOCUS}`}
        />
        <button
          type="submit"
          aria-label="Fork branch"
          className={`flex items-center gap-1 rounded-xl bg-[var(--component-accent-fill)] px-3 py-1.5 text-[12px] font-semibold text-white ${FOCUS}`}
        >
          <Plus className="h-3.5 w-3.5" />
          Fork
        </button>
      </form>
    </div>
  );
}
