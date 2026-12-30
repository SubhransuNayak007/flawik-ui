import React, { useState } from 'react';

const AMOUNTS = [1, 2, 3, 5];

/**
 * KokonutTipSelector — tactile discrete portion picker with live total summary.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutTipSelector() {
  const [selected, setSelected] = useState(2);
  return (
    <div className="w-full max-w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center shadow-sm">
      <p className="text-[13px] font-semibold text-[var(--text-primary)]">Extra salmon bites</p>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {AMOUNTS.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={selected === n}
            onClick={() => setSelected(n)}
            className={`rounded-xl border py-2 text-[14px] font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              selected === n
                ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
                : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)]'
            }`}
          >
            +{n}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[12px] text-[var(--text-secondary)]">Serving <span className="font-semibold text-[var(--text-primary)]">{selected}</span> treats at 4 PM</p>
    </div>
  );
}
