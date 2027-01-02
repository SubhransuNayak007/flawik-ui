import React from 'react';
import CultTextGif from './CultTextGif';

export default function CultTextGifShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
      <CultTextGif src="/images/cats/moon-cat.jpg" text="FLAWIK" size="xl" />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Image-clipped display typography with automatic ink fallback.
      </p>
    </div>
  );
}
