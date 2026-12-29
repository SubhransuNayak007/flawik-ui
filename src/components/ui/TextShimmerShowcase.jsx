import React from 'react';
import TextShimmer from './TextShimmer';

export default function TextShimmerShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6">
      <TextShimmer className="text-[28px] font-semibold tracking-[-0.025em] sm:text-[36px]">
        Cataloguing cat naps…
      </TextShimmer>
      <TextShimmer className="text-[14px] font-medium">
        Scanning east windowsill for warm light
      </TextShimmer>
    </div>
  );
}
