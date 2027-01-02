import React from 'react';
import CultPixelHeadingWord from './CultPixelHeadingWord';

export default function CultPixelHeadingWordShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
      <CultPixelHeadingWord>Calico Archive</CultPixelHeadingWord>
      <p className="text-[12px] text-[var(--text-secondary)]">
        Hover or click to cycle the heading treatment.
      </p>
    </div>
  );
}
