import React from 'react';
import CultPixelHeadingCharacter from './CultPixelHeadingCharacter';

export default function CultPixelHeadingCharacterShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
      <CultPixelHeadingCharacter text="Moonlit Library" />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Hover individual characters to shift their glyph style.
      </p>
    </div>
  );
}
