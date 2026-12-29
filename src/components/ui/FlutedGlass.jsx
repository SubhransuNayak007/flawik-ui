import React, { useState } from 'react';

/**
 * FlutedGlass — ribbed architectural glass overlay creating vertical optical
 * refraction bands over bold typography and geometric shapes.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function FlutedGlass({ className = '' }) {
  const [ribWidth, setRibWidth] = useState(14);

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <div className="relative flex h-[260px] w-full max-w-[460px] items-center justify-center overflow-hidden rounded-[26px] border border-[var(--border-strong)] bg-[var(--surface)]">
        <div className="pointer-events-none relative z-0 flex flex-col items-center">
          <span className="h-24 w-24 rounded-full bg-[var(--component-accent,#007aff)]" />
          <p className="-mt-16 text-[64px] font-semibold leading-none tracking-[-0.04em] text-[var(--text-primary)]">
            Fluted
          </p>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 backdrop-blur-[3px]"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.02) ${ribWidth * 0.45}px, rgba(0,0,0,0.22) ${ribWidth * 0.85}px, rgba(255,255,255,0.18) ${ribWidth}px)`,
          }}
        />
      </div>
      <label className="flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-[12px] text-[var(--text-secondary)]">
        <span className="font-semibold text-[var(--text-primary)]">Rib width</span>
        <input
          type="range"
          min="8"
          max="28"
          value={ribWidth}
          onChange={(e) => setRibWidth(Number(e.target.value))}
          className="w-24 accent-[var(--component-accent,#007aff)]"
        />
      </label>
    </div>
  );
}
