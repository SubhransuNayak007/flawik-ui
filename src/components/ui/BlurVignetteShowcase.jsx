import React, { useState } from 'react';
import BlurVignette from './BlurVignette';

export default function BlurVignetteShowcase() {
  const [blur, setBlur] = useState(12);

  return (
    <div className="flex w-full max-w-[380px] flex-col items-center gap-4 px-4">
      <BlurVignette blur={blur} height="48%" className="h-[260px] w-full">
        <img
          src="/images/cats/moon-cat.jpg"
          alt="Moon cat illustration"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-4 pt-6">
          <p className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--neutral-0)]">
            Midnight vigil
          </p>
          <p className="mt-0.5 text-[12.5px] text-[var(--neutral-200)]">
            Soft progressive blur lifts foreground text cleanly off imagery.
          </p>
        </div>
      </BlurVignette>

      <label className="flex items-center gap-2.5 text-[12px] text-[var(--text-secondary)]">
        <span>Blur</span>
        <input
          type="range"
          min={2}
          max={24}
          step={2}
          value={blur}
          onChange={(e) => setBlur(Number(e.target.value))}
          className="w-28 accent-[var(--component-accent,#007aff)]"
        />
        <span className="w-9 font-mono text-[11px] tabular-nums text-[var(--text-primary)]">{blur}px</span>
      </label>
    </div>
  );
}
