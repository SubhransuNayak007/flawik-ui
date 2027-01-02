import React from 'react';
import TrueFocusHeadline from './TrueFocusHeadline';

export default function TrueFocusHeadlineShowcase() {
  return (
    <div className="flex w-full max-w-2xl flex-col items-center justify-center gap-4 px-4 py-8 text-center">
      <TrueFocusHeadline sentence="Built clean for curious cats" blurAmount={3.5} intervalMs={1900} />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Hover or focus any word to lock the reticle in place.
      </p>
    </div>
  );
}
