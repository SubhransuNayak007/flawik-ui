import React, { useState } from 'react';

const RATIOS = [
  { id: '1:1', cls: 'h-24 w-24' },
  { id: '4:3', cls: 'h-24 w-32' },
  { id: '16:9', cls: 'h-20 w-36' },
];

/**
 * KiboImageCrop — aspect-ratio crop frame selector switching live preview proportions.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboImageCrop() {
  const [ratio, setRatio] = useState(RATIOS[1]);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex h-32 w-48 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--sunken)]">
        <div className={`${ratio.cls} flex items-center justify-center rounded-lg border-2 border-dashed border-[var(--component-accent)] bg-[var(--surface)] font-mono text-[12px] font-semibold text-[var(--component-accent)]`}>
          {ratio.id}
        </div>
      </div>
      <div className="flex gap-1.5">
        {RATIOS.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={ratio.id === r.id}
            onClick={() => setRatio(r)}
            className={`rounded-lg px-3 py-1 font-mono text-[12px] font-semibold ${ratio.id === r.id ? 'bg-[var(--component-accent-fill)] text-white' : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]'}`}
          >
            {r.id}
          </button>
        ))}
      </div>
    </div>
  );
}
