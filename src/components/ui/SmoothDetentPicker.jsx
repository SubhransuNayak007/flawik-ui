import React, { useState } from 'react';

const TICKS = Array.from({ length: 21 }, (_, i) => i * 5);
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * SmoothDetentPicker — tactile ruler-notch detent picker snapping cleanly
 * across 5-unit intervals with live readout and range sync.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothDetentPicker({ className = '' }) {
  const [val, setVal] = useState(65);

  return (
    <div className={`w-full max-w-[400px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-baseline justify-between pb-3">
        <span className="text-[13px] font-semibold text-[var(--text-secondary)]">Blur detent</span>
        <span className="font-mono text-[28px] font-semibold leading-none tabular-nums text-[var(--component-accent)]">
          {val}px
        </span>
      </div>

      <div className="flex h-12 items-end justify-between rounded-2xl border border-[var(--border)] bg-[var(--elevated)] px-3 pb-2">
        {TICKS.map((t) => {
          const major = t % 20 === 0;
          const active = t === val;
          return (
            <button
              key={t}
              type="button"
              aria-label={`Set ${t}px`}
              onClick={() => setVal(t)}
              className={`flex h-full w-2 items-end justify-center ${FOCUS}`}
            >
              <span
                aria-hidden="true"
                className={`block w-0.5 rounded-full transition-colors ${
                  active
                    ? 'h-8 bg-[var(--component-accent)]'
                    : major
                    ? 'h-5 bg-[var(--text-primary)]/60'
                    : 'h-3 bg-[var(--border-strong)]'
                }`}
              />
            </button>
          );
        })}
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={val}
        aria-label="Blur detent slider"
        onChange={(e) => setVal(Number(e.target.value))}
        className={`mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent)] ${FOCUS}`}
      />
    </div>
  );
}
