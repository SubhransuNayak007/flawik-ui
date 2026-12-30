import React from 'react';
import { Check } from 'lucide-react';

const PILLS = [
  { label: 'Published', active: true },
  { label: 'Draft', active: false },
  { label: 'Archived', active: false },
];

/**
 * KiboPill — compact semantic status pill group using monochrome ink and blue accent.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboPill() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {PILLS.map((p) => (
        <span
          key={p.label}
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[12px] font-semibold ${
            p.active
              ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/12 text-[var(--component-accent)]'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]'
          }`}
        >
          {p.active && <Check className="h-3 w-3" aria-hidden="true" />}
          {p.label}
        </span>
      ))}
    </div>
  );
}
