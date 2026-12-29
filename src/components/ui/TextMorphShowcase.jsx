import React, { useState } from 'react';
import TextMorph from './TextMorph';
import GlassButton from './GlassButton';

const WORDS = ['Confirm', 'Confirmed', 'Continue', 'Complete'];

export default function TextMorphShowcase() {
  const [idx, setIdx] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 px-4">
      <div className="text-[36px] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[44px]">
        <TextMorph>{WORDS[idx]}</TextMorph>
      </div>
      <GlassButton variant="accent" size="sm" onClick={() => setIdx((i) => (i + 1) % WORDS.length)}>
        Morph label
      </GlassButton>
    </div>
  );
}
