import React from 'react';
import AnimataMovingGradient from './AnimataMovingGradient';

export default function AnimataMovingGradientShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataMovingGradient className="flex min-h-48 w-full max-w-md items-center justify-center rounded-xl border border-[var(--border)] p-6">
        <div className="text-center">
          <p className="text-base font-semibold text-[var(--text-primary)]">Miso &amp; Soba</p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Gentle ambient gradient surface
          </p>
        </div>
      </AnimataMovingGradient>
    </div>
  );
}
