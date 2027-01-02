import React from 'react';
import CultBgAnimatedFractalDotGrid from './CultBgAnimatedFractalDotGrid';

export default function CultBgAnimatedFractalDotGridShowcase() {
  return (
    <div className="h-[280px] w-full max-w-[460px] p-4">
      <CultBgAnimatedFractalDotGrid>
        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
          <p className="text-[16px] font-semibold text-[var(--text-primary)]">
            Fractal Dot Grid
          </p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
            Move your pointer across the field to ripple the lattice.
          </p>
        </div>
      </CultBgAnimatedFractalDotGrid>
    </div>
  );
}
