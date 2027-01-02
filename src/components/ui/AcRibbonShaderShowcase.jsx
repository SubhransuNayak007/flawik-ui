import React, { useState } from 'react';
import AcRibbonShader from './AcRibbonShader';

export default function AcRibbonShaderShowcase() {
  const [speed, setSpeed] = useState(1);

  return (
    <div className="flex w-full flex-col items-center gap-4 p-4">
      <AcRibbonShader speed={speed} className="min-h-[220px]">
        <div className="mx-auto max-w-xs rounded-xl border border-[var(--border)] bg-[var(--elevated)]/85 px-4 py-3 backdrop-blur-sm">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            Silk Ribbon Field
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Interference waves in pure greyscale with one blue ribbon crest.
          </p>
        </div>
      </AcRibbonShader>

      <button
        type="button"
        onClick={() => setSpeed((s) => (s === 1 ? 2.2 : 1))}
        className="rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Ribbon Flow: {speed === 1 ? 'Calm' : 'Brisk'}
      </button>
    </div>
  );
}
