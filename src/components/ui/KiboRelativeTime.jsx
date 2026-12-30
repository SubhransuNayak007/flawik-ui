import React, { useState } from 'react';
import { Clock } from 'lucide-react';

const UNITS = [
  { label: '2m ago', full: 'Today at 14:28 UTC' },
  { label: '1h ago', full: 'Today at 13:30 UTC' },
  { label: 'Yesterday', full: 'Dec 28 at 09:15 UTC' },
];

/**
 * KiboRelativeTime — crisp timestamp pill toggling between relative and exact formats.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboRelativeTime() {
  const [idx, setIdx] = useState(0);
  const [exact, setExact] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={() => setExact((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-[13px] font-semibold text-[var(--text-primary)] shadow-xs hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        <Clock className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />
        <span>{exact ? UNITS[idx].full : UNITS[idx].label}</span>
      </button>
      <div className="flex gap-1.5">
        {UNITS.map((u, i) => (
          <button
            key={u.label}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
              i === idx ? 'bg-[var(--component-accent-fill)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
            }`}
          >
            {u.label}
          </button>
        ))}
      </div>
    </div>
  );
}
