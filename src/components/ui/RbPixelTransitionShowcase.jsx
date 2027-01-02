import React from 'react';
import RbPixelTransition from './RbPixelTransition';

export default function RbPixelTransitionShowcase() {
  return (
    <div className="flex w-full max-w-[440px] flex-col items-center gap-3 px-4">
      <RbPixelTransition
        firstContent={
          <div className="text-center">
            <p className="text-[18px] font-semibold text-[var(--text-primary)]">Miso (Asleep)</p>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">Hover or click to wake</p>
          </div>
        }
        secondContent={
          <div className="text-center">
            <p className="text-[18px] font-semibold text-[var(--component-accent,#007aff)]">
              Miso (Alert)
            </p>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">Heard the treat jar open</p>
          </div>
        }
      />
    </div>
  );
}
