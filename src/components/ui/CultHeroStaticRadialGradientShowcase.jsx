import React, { useState } from 'react';
import CultHeroStaticRadialGradient from './CultHeroStaticRadialGradient';

export default function CultHeroStaticRadialGradientShowcase() {
  const [variant, setVariant] = useState('dark');

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-3 p-4">
      <div className="h-[230px] w-full">
        <CultHeroStaticRadialGradient variant={variant}>
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <p className={`text-[18px] font-semibold ${variant === 'dark' ? 'text-white' : 'text-[#0A0A0A]'}`}>
              Static Radial Focal
            </p>
            <p className={`mt-1 text-[12px] ${variant === 'dark' ? 'text-white/75' : 'text-[#525252]'}`}>
              Subtle grain and off-axis blue spotlight.
            </p>
          </div>
        </CultHeroStaticRadialGradient>
      </div>
      <div className="flex justify-center gap-1.5">
        {['dark', 'light'].map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={variant === v}
            onClick={() => setVariant(v)}
            className={`rounded-lg border px-3 py-1 text-[11px] font-semibold capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              variant === v
                ? 'border-[var(--component-accent,#007AFF)] bg-[var(--component-accent-fill,#0071EB)] text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
