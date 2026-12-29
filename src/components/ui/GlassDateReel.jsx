import React from 'react';

/**
 * GlassDateReel — interactive drum-style date picker wheels wrapped in a
 * frosted liquid glass highlight band.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function ReelColumn({ items, selected, onSelect, label }) {
  const idx = items.indexOf(selected);
  const prev = items[(idx - 1 + items.length) % items.length];
  const next = items[(idx + 1) % items.length];

  return (
    <div className="flex w-16 flex-col items-center gap-1" role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onSelect(prev)}
        className="h-8 w-full cursor-pointer rounded-lg text-[13px] text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        {prev}
      </button>
      <div className="flex h-10 w-full items-center justify-center text-[15px] font-semibold tabular-nums text-[var(--text-primary)]">
        {selected}
      </div>
      <button
        type="button"
        onClick={() => onSelect(next)}
        className="h-8 w-full cursor-pointer rounded-lg text-[13px] text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        {next}
      </button>
    </div>
  );
}

export default function GlassDateReel({ month = 'Dec', day = 30, year = 2026, onChange, className = '' }) {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const years = [2024, 2025, 2026, 2027, 2028];

  return (
    <div
      className={`relative inline-flex items-center gap-2 rounded-[26px] border border-[var(--border-strong)] bg-[var(--surface)]/75 px-5 py-4 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_16px_38px_-18px_rgba(0,0,0,0.4)] select-none ${className}`}
    >
      {/* Optical selection band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-1/2 h-10 -translate-y-1/2 rounded-xl border border-[var(--component-accent,#007aff)]/45 bg-[var(--elevated)]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
      />
      <div className="relative z-10 flex items-center gap-2">
        <ReelColumn label="Month" items={MONTHS} selected={month} onSelect={(m) => onChange?.({ month: m, day, year })} />
        <ReelColumn label="Day" items={days} selected={day} onSelect={(d) => onChange?.({ month, day: d, year })} />
        <ReelColumn label="Year" items={years} selected={year} onSelect={(y) => onChange?.({ month, day, year: y })} />
      </div>
    </div>
  );
}
