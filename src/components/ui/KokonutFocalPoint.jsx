import React, { useState } from 'react';

/**
 * KokonutFocalPoint — interactive image focal-point crosshair selector reporting X/Y%.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutFocalPoint() {
  const [pt, setPt] = useState({ x: 52, y: 44 });

  const pick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(0, Math.min(100, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    setPt({ x, y });
  };

  return (
    <div className="w-full max-w-[300px] space-y-2.5">
      <button
        type="button"
        onClick={pick}
        aria-label="Set crop focal point"
        className="relative h-40 w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
        style={{
          backgroundImage: 'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '33.3% 33.3%',
        }}
      >
        <span
          style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
          className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--component-accent)] bg-[var(--component-accent)]/25 shadow-sm"
        />
      </button>
      <p className="text-center font-mono text-[12px] tabular-nums text-[var(--text-secondary)]">
        object-position: {pt.x}% {pt.y}%
      </p>
    </div>
  );
}
