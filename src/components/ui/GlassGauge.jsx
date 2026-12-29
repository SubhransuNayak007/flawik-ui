import React from 'react';

/**
 * GlassGauge — circular SVG progress gauge and linear progress bar housed in
 * a frosted liquid glass card.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassGauge({ value = 72, label = 'Nap battery', className = '' }) {
  const clamped = Math.max(0, Math.min(100, value));
  const r = 52;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped / 100);

  return (
    <div
      className={`flex flex-col items-center gap-3 rounded-[28px] border border-[var(--border-strong)] bg-[var(--surface)]/75 p-6 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_16px_38px_-18px_rgba(0,0,0,0.4)] ${className}`}
    >
      <div className="relative h-32 w-32">
        <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle
            cx="64"
            cy="64"
            r={r}
            fill="none"
            stroke="var(--border)"
            strokeWidth="12"
          />
          <circle
            cx="64"
            cy="64"
            r={r}
            fill="none"
            stroke="var(--component-accent,#007aff)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            className="transition-[stroke-dashoffset] duration-200"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-[26px] font-semibold tabular-nums text-[var(--text-primary)]">
            {clamped}%
          </span>
        </div>
      </div>
      <span className="text-[12.5px] font-semibold text-[var(--text-secondary)]">{label}</span>
    </div>
  );
}
