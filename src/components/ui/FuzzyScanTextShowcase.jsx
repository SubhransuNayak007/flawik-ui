import React from 'react';
import FuzzyScanText from './FuzzyScanText';

export default function FuzzyScanTextShowcase() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-3 px-4 py-8">
      <FuzzyScanText text="WHISKERS" fontSize={62} baseIntensity={0.32} hoverIntensity={0.0} />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Hover over the letters to stabilize the horizontal scan slices.
      </p>
    </div>
  );
}
