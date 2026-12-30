import React, { useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutSlideToConfirm — tactile range-backed confirmation rail supporting
 * pointer drag and keyboard stepping with reset.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutSlideToConfirm({ className = '' }) {
  const [val, setVal] = useState(0);
  const confirmed = val >= 95;

  return (
    <div className={`w-full max-w-[340px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <p className="pb-3 text-center text-[13px] font-semibold text-[var(--text-primary)]">
        {confirmed ? 'Treats dispensed' : 'Slide to dispense treats'}
      </p>

      <div className="relative flex h-12 items-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--sunken)] p-1">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-full origin-left bg-[var(--component-accent)]/20 transition-transform"
          style={{ transform: `scaleX(${val / 100})` }}
        />
        <span className="pointer-events-none absolute inset-x-0 text-center text-[12px] font-semibold text-[var(--text-secondary)]">
          {confirmed ? 'Confirmed' : 'Slide across'}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={confirmed ? 100 : val}
          disabled={confirmed}
          aria-label="Slide to confirm"
          onChange={(e) => {
            const v = Number(e.target.value);
            setVal(v >= 95 ? 100 : v);
          }}
          className={`relative z-10 h-full w-full cursor-pointer opacity-0 ${FOCUS}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1 left-1 flex h-10 w-10 items-center justify-center rounded-full shadow-md transition-transform ${
            confirmed ? 'bg-[var(--component-accent-fill)] text-white' : 'bg-[var(--accent)] text-[var(--accent-contrast)]'
          }`}
          style={{ transform: `translateX(${((confirmed ? 100 : val) / 100) * 238}px)` }}
        >
          {confirmed ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
        </span>
      </div>

      {confirmed && (
        <button
          type="button"
          onClick={() => setVal(0)}
          className={`mx-auto mt-3 flex items-center gap-1 rounded-full bg-[var(--sunken)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      )}
    </div>
  );
}
