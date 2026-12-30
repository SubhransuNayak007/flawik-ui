import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

/**
 * WheelPicker — vertical selector drum cycling cleanly between discrete options.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function WheelPicker({ options = ['15 min', '30 min', '60 min', '90 min'], defaultIndex = 1 }) {
  const [idx, setIdx] = useState(defaultIndex);
  const prev = options[(idx - 1 + options.length) % options.length];
  const curr = options[idx];
  const next = options[(idx + 1) % options.length];

  return (
    <div className="flex w-[180px] flex-col items-center gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
      <button
        type="button"
        aria-label="Previous option"
        onClick={() => setIdx((i) => (i - 1 + options.length) % options.length)}
        className="flex h-7 w-full items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        <ChevronUp className="h-4 w-4" aria-hidden="true" />
      </button>
      <div className="text-[13px] text-[var(--text-subtle)]">{prev}</div>
      <div className="w-full rounded-xl bg-[var(--component-accent)]/12 py-2 text-center text-[16px] font-semibold tabular-nums text-[var(--component-accent)]">
        {curr}
      </div>
      <div className="text-[13px] text-[var(--text-subtle)]">{next}</div>
      <button
        type="button"
        aria-label="Next option"
        onClick={() => setIdx((i) => (i + 1) % options.length)}
        className="flex h-7 w-full items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
