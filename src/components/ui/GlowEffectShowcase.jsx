import React from 'react';
import GlowEffect from './GlowEffect';

export default function GlowEffectShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-6">
      <GlowEffect className="w-full max-w-[330px]">
        <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          Soft ambient halo
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[var(--text-secondary)]">
          Gentle radial illumination using Flawik’s neutral ink and blue accent.
        </p>
      </GlowEffect>
    </div>
  );
}
