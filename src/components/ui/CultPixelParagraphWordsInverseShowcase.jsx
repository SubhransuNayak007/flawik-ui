import React from 'react';
import CultPixelParagraphWordsInverse from './CultPixelParagraphWordsInverse';

export default function CultPixelParagraphWordsInverseShowcase() {
  return (
    <div className="flex h-full w-full max-w-[440px] items-center justify-center p-6">
      <CultPixelParagraphWordsInverse
        text="CATALOG ENTRY 04: MOON CAT SLEEPS ON THE TOP SHELF OF THE ARCHIVE."
        plainWords={['MOON CAT', 'ARCHIVE']}
      />
    </div>
  );
}
