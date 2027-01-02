import React from 'react';
import RbLogoLoop from './RbLogoLoop';

export default function RbLogoLoopShowcase() {
  return (
    <div className="flex w-full max-w-[540px] flex-col items-center gap-3 px-4">
      <RbLogoLoop />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Hover the marquee to pause the loop.
      </p>
    </div>
  );
}
