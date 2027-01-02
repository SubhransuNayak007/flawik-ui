import React from 'react';
import CultPixelParagraphWords from './CultPixelParagraphWords';

export default function CultPixelParagraphWordsShowcase() {
  return (
    <div className="flex h-full w-full max-w-[440px] items-center justify-center p-6">
      <CultPixelParagraphWords
        text="Every shelf in the Flawik library documents monochrome interfaces, tactile motion, and calm tabby habits."
        pixelWords={['Flawik library', 'monochrome', 'tabby habits']}
      />
    </div>
  );
}
