import React, { useState } from 'react';

/**
 * AnimataProgressRing — compact SVG multi-ring progress readout with click cycling.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataProgressRing() {
  const [pct, setPct] = useState(78);
  const r = 46;
  const c = 2 * Math.PI * r;
  return (
    <button
      type="button"
      onClick={() => setPct((p) => (p >= 90 ? 25 : p + 25))}
      className="relative flex h-28 w-28 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      aria-label={`Progress ${pct} percent, click to cycle`}
    >
      <svg width="112" height="112" viewBox="0 0 112 112" className="-rotate-90">
        <circle cx="56" cy="56" r={r} fill="none" stroke="var(--border)" strokeWidth="8" />
        <circle
          cx="56"
          cy="56"
          r={r}
          fill="none"
          stroke="var(--component-accent)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (pct / 100) * c}
          className="transition-[stroke-dashoffset] duration-300"
        />
      </svg>
      <span className="absolute text-[18px] font-semibold tabular-nums text-[var(--text-primary)]">{pct}%</span>
    </button>
  );
}
