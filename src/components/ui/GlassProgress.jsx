import React from 'react';

/**
 * GlassProgress — linear liquid glass progress bar with smooth optical fill
 * and percentage readout.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassProgress({ value = 64, label = 'Nap cycle', className = '' }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={`flex w-full max-w-[360px] flex-col gap-2 ${className}`}>
      <div className="flex items-center justify-between text-[12.5px]">
        <span className="font-semibold text-[var(--text-primary)]">{label}</span>
        <span className="font-mono tabular-nums text-[var(--text-secondary)]">{pct}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label={label}
        className="h-3.5 w-full overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--sunken)] p-0.5 backdrop-blur-xl shadow-[inset_0_1px_4px_rgba(0,0,0,0.16)]"
      >
        <div
          className="h-full w-full origin-left rounded-full bg-[var(--component-accent-fill,#0071eb)] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-transform duration-300"
          style={{ transform: `scaleX(${pct / 100})` }}
        />
      </div>
    </div>
  );
}
