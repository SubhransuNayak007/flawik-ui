import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

/**
 * CossNumberField — accessible numeric stepper input bounded with clear controls.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossNumberField({ min = 0, max = 20, initial = 3 }) {
  const [val, setVal] = useState(initial);
  return (
    <div className="inline-flex items-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
      <button
        type="button"
        aria-label="Decrease"
        disabled={val <= min}
        onClick={() => setVal((v) => Math.max(min, v - 1))}
        className="flex h-10 w-10 items-center justify-center text-[var(--text-primary)] hover:bg-[var(--sunken)] disabled:opacity-35"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="w-14 text-center font-mono text-[15px] font-semibold tabular-nums text-[var(--text-primary)]">{val}</span>
      <button
        type="button"
        aria-label="Increase"
        disabled={val >= max}
        onClick={() => setVal((v) => Math.min(max, v + 1))}
        className="flex h-10 w-10 items-center justify-center text-[var(--text-primary)] hover:bg-[var(--sunken)] disabled:opacity-35"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
