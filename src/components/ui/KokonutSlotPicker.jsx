import React, { useState } from 'react';

const SLOTS = ['09:00', '10:30', '13:00', '15:30', '17:00', '19:30'];

/**
 * KokonutSlotPicker — compact time-slot reservation grid with instant blue highlight.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutSlotPicker() {
  const [slot, setSlot] = useState('13:00');
  return (
    <div className="w-full max-w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <p className="mb-3 text-[13px] font-semibold text-[var(--text-primary)]">Pick a nap slot</p>
      <div className="grid grid-cols-3 gap-2">
        {SLOTS.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={slot === s}
            onClick={() => setSlot(s)}
            className={`rounded-xl border py-2 font-mono text-[12px] font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              slot === s
                ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
                : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
