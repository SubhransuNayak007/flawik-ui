import React, { useState } from 'react';

/**
 * TwentyFirstCircleProgress — compact SVG ring meter cycling completion steps.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstCircleProgress() {
  const [pct, setPct] = useState(64);
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <button type="button" onClick={() => setPct((p) => (p >= 95 ? 20 : p + 20))} className="relative flex h-24 w-24 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]" aria-label={`Completion ${pct}%`}>
      <svg width="96" height="96" viewBox="0 0 96 96" className="-rotate-90">
        <circle cx="48" cy="48" r={r} fill="none" stroke="var(--border)" strokeWidth="7" />
        <circle cx="48" cy="48" r={r} fill="none" stroke="var(--component-accent)" strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c} />
      </svg>
      <span className="absolute text-[15px] font-semibold tabular-nums text-[var(--text-primary)]">{pct}%</span>
    </button>
  );
}
