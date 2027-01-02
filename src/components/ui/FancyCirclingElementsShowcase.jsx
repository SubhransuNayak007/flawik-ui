import React, { useState } from 'react';
import FancyCirclingElements from './FancyCirclingElements';

const TAGS = ['Miso', 'Nori', 'Yuzu', 'Mochi', 'Soba', 'Tofu'];

export default function FancyCirclingElementsShowcase() {
  const [direction, setDirection] = useState('normal');
  const [radius, setRadius] = useState(82);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="relative flex h-[250px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full border border-dashed border-[var(--border-strong)]"
          style={{ width: radius * 2, height: radius * 2 }}
        />
        <div className="z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--elevated)] text-[12px] font-semibold text-[var(--text-primary)] shadow-sm">
          Cats
        </div>
        <FancyCirclingElements radius={radius} duration={12} direction={direction} pauseOnHover className="absolute inset-0">
          {TAGS.map((tag, i) => (
            <div
              key={tag}
              className={`rounded-full border px-3 py-1 text-[12px] font-semibold shadow-sm ${
                i === 0
                  ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]'
              }`}
            >
              {tag}
            </div>
          ))}
        </FancyCirclingElements>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setDirection((d) => (d === 'normal' ? 'reverse' : 'normal'))}
          className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Direction: {direction === 'normal' ? 'Clockwise' : 'Counter-clockwise'}
        </button>

        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {[68, 82, 96].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRadius(r)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                radius === r
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {r}px
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
