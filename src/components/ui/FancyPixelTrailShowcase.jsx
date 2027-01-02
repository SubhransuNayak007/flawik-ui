import React, { useState } from 'react';
import FancyPixelTrail from './FancyPixelTrail';

export default function FancyPixelTrailShowcase() {
  const [pixelSize, setPixelSize] = useState(24);
  const [useAccent, setUseAccent] = useState(true);

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-4 px-4">
      <div className="relative flex h-[240px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
        <FancyPixelTrail
          pixelSize={pixelSize}
          fadeDuration={550}
          pixelClassName={
            useAccent
              ? 'bg-[var(--component-accent,#007aff)] rounded-[3px]'
              : 'bg-[var(--text-primary)] rounded-[3px]'
          }
        />
        <div className="pointer-events-none relative z-10 text-center">
          <p className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Trace the laser pointer
          </p>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            Move your cursor across the grid to leave fading pixel pawprints
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {[16, 24, 36].map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setPixelSize(size)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                pixelSize === size
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {size}px
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setUseAccent((v) => !v)}
          aria-pressed={useAccent}
          className={`cursor-pointer rounded-xl border px-3 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
            useAccent
              ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)] text-[var(--component-accent,#007aff)]'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Blue accent
        </button>
      </div>
    </div>
  );
}
