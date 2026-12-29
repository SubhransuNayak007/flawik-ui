import React, { useState } from 'react';
import ShaderMeshGradient from './ShaderMeshGradient';
import { getSiteTheme } from '../../lib/siteTheme';

export default function ShaderMeshGradientShowcase() {
  const [theme] = useState(() => getSiteTheme());
  const [speed, setSpeed] = useState(0.8);
  const [strength, setStrength] = useState(0.75);
  const [density, setDensity] = useState(1.6);

  return (
    <div className="flex h-full w-full items-center justify-center px-2">
    <div className="flex w-full max-w-[680px] flex-col items-center gap-4">
      <div className="h-[340px] w-full sm:h-[380px]">
        <ShaderMeshGradient
          theme={theme}
          speed={speed}
          strength={strength}
          density={density}
        />
      </div>

      <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-[12px] text-[var(--text-secondary)]">
        <label className="flex items-center gap-2">
          <span className="font-semibold text-[var(--text-primary)]">Speed</span>
          <input
            type="range"
            min="0.1"
            max="2.4"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-20 accent-[var(--component-accent,#007aff)]"
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="font-semibold text-[var(--text-primary)]">Wave</span>
          <input
            type="range"
            min="0.2"
            max="1.5"
            step="0.05"
            value={strength}
            onChange={(e) => setStrength(Number(e.target.value))}
            className="w-20 accent-[var(--component-accent,#007aff)]"
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="font-semibold text-[var(--text-primary)]">Density</span>
          <input
            type="range"
            min="0.6"
            max="3.0"
            step="0.1"
            value={density}
            onChange={(e) => setDensity(Number(e.target.value))}
            className="w-20 accent-[var(--component-accent,#007aff)]"
          />
        </label>
      </div>
    </div>
    </div>
  );
}
