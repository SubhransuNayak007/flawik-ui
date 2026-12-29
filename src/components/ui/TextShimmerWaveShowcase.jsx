import React from 'react';
import TextShimmerWave from './TextShimmerWave';

export default function TextShimmerWaveShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="text-[24px] tracking-[-0.02em] sm:text-[28px]">
        <TextShimmerWave>Indexing cat library...</TextShimmerWave>
      </div>
    </div>
  );
}
