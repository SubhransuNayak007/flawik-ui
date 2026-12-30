import React, { useState } from 'react';

/**
 * KiboComparison — interactive draggable before/after split curtain card.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboComparison({ className = '' }) {
  const [pos, setPos] = useState(50);

  return (
    <div className={`w-full max-w-[340px] space-y-3 ${className}`}>
      <div className="relative h-40 overflow-hidden rounded-2xl border border-[var(--border)] select-none">
        <div className="absolute inset-0 flex items-center justify-end bg-neutral-950 p-5 text-right text-white">
          <div>
            <p className="text-[11px] font-semibold text-[#4DA3FF]">Dark theme</p>
            <p className="text-[18px] font-semibold">Obsidian UI</p>
          </div>
        </div>
        <div
          className="absolute inset-0 flex items-center justify-start bg-white p-5 text-neutral-900"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <div>
            <p className="text-[11px] font-semibold text-[#007AFF]">Light theme</p>
            <p className="text-[18px] font-semibold">Paper UI</p>
          </div>
        </div>
        <div
          aria-hidden="true"
          style={{ left: `${pos}%` }}
          className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-[var(--component-accent)]"
        />
      </div>
      <input
        type="range"
        min={5}
        max={95}
        value={pos}
        aria-label="Comparison split position"
        onChange={(e) => setPos(Number(e.target.value))}
        className="w-full accent-[#007AFF]"
      />
    </div>
  );
}
