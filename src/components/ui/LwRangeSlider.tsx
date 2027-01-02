// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
export function RangeSlider() {
  const [low, setLow] = useState(24);
  const [high, setHigh] = useState(76);
  return (
    <div className="w-full max-w-[340px] space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-semibold text-[var(--text-primary)]">Range</span>
        <span className="font-mono text-[var(--component-accent)]">{low} - {high}</span>
      </div>
      <div className="relative h-6">
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-[var(--sunken)]" />
        <div className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[var(--component-accent-fill)]" style={{ left: `${low}%`, right: `${100 - high}%` }} />
        <input type="range" min={0} max={90} value={low} aria-label="Minimum" onChange={e => setLow(Math.min(Number(e.target.value), high - 5))} className="pointer-events-auto absolute inset-0 w-full cursor-pointer opacity-0" />
        <input type="range" min={10} max={100} value={high} aria-label="Maximum" onChange={e => setHigh(Math.max(Number(e.target.value), low + 5))} className="pointer-events-auto absolute inset-0 w-full cursor-pointer opacity-0" />
        <span className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[var(--component-accent-fill)] shadow" style={{ left: `${low}%` }} />
        <span className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[var(--component-accent-fill)] shadow" style={{ left: `${high}%` }} />
      </div>
    </div>
  );
}
export default RangeSlider;