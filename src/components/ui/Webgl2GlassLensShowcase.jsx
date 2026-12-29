import React, { useState } from 'react';
import Webgl2GlassLens from './Webgl2GlassLens';
import { getSiteTheme } from '../../lib/siteTheme';

export default function Webgl2GlassLensShowcase() {
  const [theme] = useState(() => getSiteTheme());
  const [refraction, setRefraction] = useState(0.65);
  const [frost, setFrost] = useState(0.14);
  const [radius, setRadius] = useState(86);

  return (
    <div className="flex h-full w-full items-center justify-center px-2">
    <div className="flex w-full max-w-[680px] flex-col items-center gap-4">
      <div className="h-[340px] w-full sm:h-[380px]">
        <Webgl2GlassLens
          theme={theme}
          radius={radius}
          refraction={refraction}
          frost={frost}
          headline="Quiet glass."
          subline="Cat nap index — Edition 04"
        />
      </div>

      <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-[12px] text-[var(--text-secondary)]">
        <label className="flex items-center gap-2">
          <span className="font-semibold text-[var(--text-primary)]">Bend</span>
          <input
            type="range"
            min="0.15"
            max="1"
            step="0.05"
            value={refraction}
            onChange={(e) => setRefraction(Number(e.target.value))}
            className="w-20 accent-[var(--component-accent,#007aff)]"
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="font-semibold text-[var(--text-primary)]">Frost</span>
          <input
            type="range"
            min="0"
            max="0.6"
            step="0.02"
            value={frost}
            onChange={(e) => setFrost(Number(e.target.value))}
            className="w-20 accent-[var(--component-accent,#007aff)]"
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="font-semibold text-[var(--text-primary)]">Size</span>
          <input
            type="range"
            min="54"
            max="124"
            step="2"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-20 accent-[var(--component-accent,#007aff)]"
          />
        </label>
      </div>
    </div>
    </div>
  );
}
