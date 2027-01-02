import React from 'react';
import CultBgAnimatedGradient from './CultBgAnimatedGradient';

export default function CultBgAnimatedGradientShowcase() {
  return (
    <div className="h-[260px] w-full max-w-[460px] p-4">
      <CultBgAnimatedGradient>
        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
          <p className="text-[16px] font-semibold text-[var(--text-primary)]">
            Ambient Radial Drift
          </p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
            Monochrome surface with a subtle blue highlight orb.
          </p>
        </div>
      </CultBgAnimatedGradient>
    </div>
  );
}
