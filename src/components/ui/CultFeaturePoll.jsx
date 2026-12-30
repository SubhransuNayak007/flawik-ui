import React, { useState } from 'react';

const OPTIONS = [
  { id: 'a', label: 'Add glass calendar', votes: 18 },
  { id: 'b', label: 'Add more shaders', votes: 29 },
  { id: 'c', label: 'Add keyboard kits', votes: 12 },
];

/**
 * CultFeaturePoll — compact product vote card visualizing share with GPU scaleX bars.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultFeaturePoll() {
  const [pick, setPick] = useState('b');
  const total = OPTIONS.reduce((sum, o) => sum + o.votes + (o.id === pick ? 1 : 0), 0);

  return (
    <div className="w-full max-w-[330px] space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <p className="mb-2 text-[13px] font-semibold text-[var(--text-primary)]">Vote next library pack</p>
      {OPTIONS.map((o) => {
        const count = o.votes + (o.id === pick ? 1 : 0);
        const pct = Math.round((count / total) * 100);
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={pick === o.id}
            onClick={() => setPick(o.id)}
            className="relative w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2 text-left text-[12px] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left bg-[var(--component-accent)]/18 transition-transform duration-300"
              style={{ transform: `scaleX(${pct / 100})` }}
            />
            <span className="relative z-10 flex items-center justify-between font-semibold text-[var(--text-primary)]">
              <span>{o.label}</span>
              <span className="tabular-nums text-[var(--component-accent)]">{pct}%</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
