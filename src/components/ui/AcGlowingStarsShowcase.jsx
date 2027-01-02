import React from 'react';
import AcGlowingStars from './AcGlowingStars';

export default function AcGlowingStarsShowcase() {
  return (
    <div className="flex min-h-[260px] w-full items-center justify-center p-6">
      <AcGlowingStars
        title="Cat Constellation"
        description="Hover across the matrix to trace Mochi's starfield in single blue."
      />
    </div>
  );
}
