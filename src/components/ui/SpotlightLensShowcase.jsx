import React from 'react';
import SpotlightLens from './SpotlightLens';

export default function SpotlightLensShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SpotlightLens size={200} className="w-full max-w-[330px] p-6">
        <p className="text-[12px] font-semibold text-[var(--component-accent)]">Spotlight surface</p>
        <h3 className="mt-1.5 text-[17px] font-semibold text-[var(--text-primary)]">Move your pointer here</h3>
        <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
          A soft radial highlight tracks the cursor without disturbing crisp text contrast.
        </p>
      </SpotlightLens>
    </div>
  );
}
