import React from 'react';

/**
 * CossMeter — accessible quantitative meter bar using GPU scaleX transform.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossMeter({ label = 'Storage used', value = 64 }) {
  return (
    <div className="w-full max-w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-semibold text-[var(--text-primary)]">{label}</span>
        <span className="font-mono text-[12px] font-semibold tabular-nums text-[var(--component-accent)]">{value}%</span>
      </div>
      <div role="meter" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--sunken)]">
        <div
          className="h-full w-full origin-left rounded-full bg-[var(--component-accent)] transition-transform duration-300"
          style={{ transform: `scaleX(${value / 100})` }}
        />
      </div>
      <p className="mt-2 text-[11px] text-[var(--text-secondary)]">6.4 GB of 10 GB library quota</p>
    </div>
  );
}
