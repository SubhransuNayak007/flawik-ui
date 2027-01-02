import React, { useState } from 'react';
import AcCloudShader from './AcCloudShader';

export default function AcCloudShaderShowcase() {
  const [speed, setSpeed] = useState(1);

  return (
    <div className="flex w-full flex-col items-center gap-4 p-4">
      <AcCloudShader speed={speed} className="min-h-[220px]">
        <div className="mx-auto max-w-xs rounded-xl border border-[var(--border)] bg-[var(--elevated)]/85 px-4 py-3 backdrop-blur-sm">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            Procedural Cloud Field
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Monochrome fBm drift behind Nori&apos;s afternoon library weather.
          </p>
        </div>
      </AcCloudShader>

      <button
        type="button"
        onClick={() => setSpeed((s) => (s === 1 ? 2.4 : 1))}
        className="rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Drift Speed: {speed === 1 ? '1x' : '2.4x'}
      </button>
    </div>
  );
}
