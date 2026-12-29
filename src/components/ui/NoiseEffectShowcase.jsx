import React, { useState } from 'react';
import NoiseEffect from './NoiseEffect';

export default function NoiseEffectShowcase() {
  const [opacity, setOpacity] = useState(0.14);
  const [speed, setSpeed] = useState(80);

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-5 px-4">
      <div className="relative flex h-[220px] w-full flex-col justify-end overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_14px_34px_-20px_rgba(0,0,0,0.25)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(120% 90% at 20% 10%, rgba(0,122,255,0.24), transparent 65%)',
          }}
        />
        <NoiseEffect opacity={opacity} speed={speed} />
        <div className="relative z-10">
          <h3 className="text-[22px] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
            Tactile film grain
          </h3>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            Subtle canvas noise softens flat gradients without heavy images.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-5 text-[12px] text-[var(--text-secondary)]">
        <label className="flex items-center gap-2">
          <span>Grain</span>
          <input
            type="range"
            min={0.04}
            max={0.35}
            step={0.02}
            value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
            className="w-24 accent-[var(--component-accent,#007aff)]"
          />
          <span className="w-9 font-mono text-[11px] tabular-nums text-[var(--text-primary)]">
            {Math.round(opacity * 100)}%
          </span>
        </label>
        <label className="flex items-center gap-2">
          <span>Refresh</span>
          <input
            type="range"
            min={0}
            max={200}
            step={20}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-24 accent-[var(--component-accent,#007aff)]"
          />
          <span className="w-11 font-mono text-[11px] tabular-nums text-[var(--text-primary)]">
            {speed === 0 ? 'Still' : `${speed}ms`}
          </span>
        </label>
      </div>
    </div>
  );
}
