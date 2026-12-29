import React, { useState } from 'react';

/**
 * DetentDial — tactile rotary knob with click-snap detents and crisp radial
 * indicator ticks. Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function DetentDial({ min = 0, max = 10, initial = 6, label = 'Purr level', className = '' }) {
  const [val, setVal] = useState(initial);
  const angle = -135 + ((val - min) / Math.max(max - min, 1)) * 270;

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <div className="relative grid h-36 w-36 place-items-center rounded-full border border-[var(--border)] bg-[var(--sunken)] shadow-[inset_0_2px_10px_rgba(0,0,0,0.16)]">
        {Array.from({ length: max - min + 1 }, (_, i) => {
          const tickAngle = -135 + (i / (max - min)) * 270;
          const active = i + min <= val;
          return (
            <span
              key={i}
              aria-hidden="true"
              style={{ transform: `rotate(${tickAngle}deg) translateY(-60px)` }}
              className={`absolute h-2.5 w-1 rounded-full transition-colors ${
                active ? 'bg-[var(--component-accent,#007aff)]' : 'bg-[var(--border-strong)]'
              }`}
            />
          );
        })}
        <button
          type="button"
          role="slider"
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={val}
          onClick={() => setVal((v) => (v >= max ? min : v + 1))}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setVal((v) => Math.min(max, v + 1)); }
            if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setVal((v) => Math.max(min, v - 1)); }
          }}
          style={{ transform: `rotate(${angle}deg)` }}
          className="relative grid h-20 w-20 cursor-pointer place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.45)] transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <span className="absolute top-2.5 h-3 w-1 rounded-full bg-[var(--component-accent,#007aff)]" />
        </button>
      </div>
      <div className="text-center">
        <p className="font-mono text-[18px] font-semibold tabular-nums text-[var(--text-primary)]">{val}</p>
        <p className="text-[12px] text-[var(--text-subtle)]">{label}</p>
      </div>
    </div>
  );
}
