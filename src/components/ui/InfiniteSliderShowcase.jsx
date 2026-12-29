import React from 'react';
import InfiniteSlider from './InfiniteSlider';

const CHIPS = ['Miso', 'Biscuit', 'Nori', 'Sesame', 'Pebble', 'Clover', 'Oat'];

export default function InfiniteSliderShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6">
      <div className="w-full max-w-[420px]">
        <InfiniteSlider items={CHIPS} duration={16} />
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">Hover to pause the stream</p>
    </div>
  );
}
