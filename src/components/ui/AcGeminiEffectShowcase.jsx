import React, { useState } from 'react';
import AcGeminiEffect from './AcGeminiEffect';

export default function AcGeminiEffectShowcase() {
  const [progress, setProgress] = useState(0.72);

  return (
    <div className="flex w-full flex-col items-center gap-4 p-4">
      <AcGeminiEffect progress={progress} />
      <label className="flex w-full max-w-xs items-center gap-3 text-xs text-[var(--text-secondary)]">
        <span className="shrink-0 font-semibold text-[var(--text-primary)]">Scrub</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
          aria-label="Scrub beam convergence progress"
          className="w-full accent-[var(--component-accent,#007aff)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        />
        <span className="w-9 text-right tabular-nums">{Math.round(progress * 100)}%</span>
      </label>
    </div>
  );
}
