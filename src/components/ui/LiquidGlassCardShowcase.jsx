import React, { useState } from 'react';
import LiquidGlassCard from './LiquidGlassCard';

export default function LiquidGlassCardShowcase() {
  const [displacement, setDisplacement] = useState(28);
  const [blur, setBlur] = useState(6);

  return (
    <div className="flex h-full w-full items-center justify-center px-2">
    <div className="flex w-full max-w-[660px] flex-col items-center gap-4">
      <div className="relative flex h-[320px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] sm:h-[360px]">
        {/* High-contrast monochrome specimen backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 overflow-hidden"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        >
          <div className="flex items-center justify-between text-[12px] font-mono text-[var(--text-subtle)]">
            <span>flawik specimen</span>
            <span>04 / 2026</span>
          </div>
          <p className="text-center text-[56px] sm:text-[72px] font-semibold leading-[0.95] tracking-[-0.04em] text-[var(--text-primary)]">
            Whisker<br />Optics
          </p>
          <div className="flex items-center justify-between">
            <span className="h-5 w-5 rounded-full bg-[var(--component-accent,#007aff)]" />
            <span className="text-[12px] font-mono text-[var(--text-subtle)]">drag the glass card</span>
          </div>
        </div>

        <LiquidGlassCard displacement={displacement} blur={blur} className="w-[260px] sm:w-[290px]">
          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-[var(--component-accent,#007aff)]">
              Liquid surface
            </span>
            <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              Refraction card
            </h3>
            <p className="text-[13px] leading-[1.45] text-[var(--text-secondary)]">
              Drag across the specimen grid to see real displacement bending underneath.
            </p>
          </div>
        </LiquidGlassCard>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-[12px] text-[var(--text-secondary)]">
        <label className="flex items-center gap-2">
          <span className="font-semibold text-[var(--text-primary)]">Warp</span>
          <input
            type="range"
            min="0"
            max="64"
            step="2"
            value={displacement}
            onChange={(e) => setDisplacement(Number(e.target.value))}
            className="w-24 accent-[var(--component-accent,#007aff)]"
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="font-semibold text-[var(--text-primary)]">Blur</span>
          <input
            type="range"
            min="0"
            max="20"
            step="1"
            value={blur}
            onChange={(e) => setBlur(Number(e.target.value))}
            className="w-24 accent-[var(--component-accent,#007aff)]"
          />
        </label>
      </div>
    </div>
    </div>
  );
}
