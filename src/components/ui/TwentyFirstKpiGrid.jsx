import React from 'react';

const STATS = [
  { label: 'React UI', val: '518' },
  { label: 'HTML / CSS', val: '3,144' },
  { label: 'Site styles', val: '409' },
];

/**
 * TwentyFirstKpiGrid — minimal 3-column metrics strip rendered with real catalog counts.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstKpiGrid() {
  return (
    <div className="grid w-full max-w-[370px] grid-cols-3 divide-x divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      {STATS.map((s) => (
        <div key={s.label} className="px-3 py-4 text-center">
          <p className="text-[20px] font-semibold tabular-nums text-[var(--text-primary)]">{s.val}</p>
          <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
