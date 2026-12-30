import React, { useState } from 'react';

/**
 * KokonutPhotoStraighten — interactive horizon angle dial rotating a framed card smoothly.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutPhotoStraighten() {
  const [angle, setAngle] = useState(0);
  return (
    <div className="flex w-full max-w-[300px] flex-col items-center gap-4">
      <div className="flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]">
        <div
          style={{ transform: `rotate(${angle}deg)` }}
          className="flex h-24 w-40 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[13px] font-semibold text-[var(--text-primary)] shadow-md transition-transform"
        >
          Horizon preview
        </div>
      </div>
      <div className="flex w-full items-center gap-3">
        <input
          type="range"
          min={-25}
          max={25}
          value={angle}
          aria-label="Straighten angle"
          onChange={(e) => setAngle(Number(e.target.value))}
          className="flex-1 accent-[#007AFF]"
        />
        <span className="w-10 text-right font-mono text-[12px] font-semibold tabular-nums text-[var(--component-accent)]">{angle}°</span>
      </div>
    </div>
  );
}
