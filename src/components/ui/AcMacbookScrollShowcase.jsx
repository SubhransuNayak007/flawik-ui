import React, { useState } from 'react';
import AcMacbookScroll from './AcMacbookScroll';

export default function AcMacbookScrollShowcase() {
  const [progress, setProgress] = useState(0.85);

  return (
    <div
      className="flex w-full flex-col items-center gap-4 p-4"
      onWheel={(e) => {
        if (Math.abs(e.deltaY) > 0) {
          setProgress((prev) =>
            Math.max(0, Math.min(1, prev + (e.deltaY > 0 ? 0.08 : -0.08)))
          );
        }
      }}
    >
      <AcMacbookScroll progress={progress} />
      <label className="flex w-full max-w-xs items-center gap-3 text-xs text-[var(--text-secondary)]">
        <span className="shrink-0 font-semibold text-[var(--text-primary)]">Lid</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
          aria-label="Adjust laptop lid angle"
          className="w-full accent-[var(--component-accent,#007aff)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        />
        <span className="w-9 text-right tabular-nums">{Math.round(progress * 100)}%</span>
      </label>
    </div>
  );
}
