import React from 'react';
import Text3dFlip from './Text3dFlip';

export default function Text3dFlipShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6">
      <div className="text-[42px] tracking-[-0.03em] sm:text-[50px]">
        <Text3dFlip front="Sunbeam" back="Patrol" />
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">Hover or click to flip</p>
    </div>
  );
}
