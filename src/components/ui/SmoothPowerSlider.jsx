import React, { useState } from 'react';

/**
 * SmoothPowerSlider — tactile wide pill slider displaying live tabular intensity readout.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothPowerSlider() {
  const [val, setVal] = useState(65);
  return (
    <div className="w-full max-w-[300px] space-y-2.5">
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-semibold text-[var(--text-primary)]">Purr intensity</span>
        <span className="font-mono text-[12px] font-semibold tabular-nums text-[var(--component-accent)]">{val}%</span>
      </div>
      <div className="relative h-10 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 origin-left bg-[var(--component-accent)]/25 transition-transform duration-150"
          style={{ transform: `scaleX(${val / 100})` }}
        />
        <input
          type="range"
          min={0}
          max={100}
          value={val}
          aria-label="Purr intensity"
          onChange={(e) => setVal(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
    </div>
  );
}
