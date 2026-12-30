import React, { useState } from 'react';
import SplitFlapText from './SplitFlapText';
import GlassButton from './GlassButton';

const WORDS = ['FLAWIK', 'NAP-04', 'PURR99', 'SILL-2'];

export default function SplitFlapTextShowcase() {
  const [idx, setIdx] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 p-6">
      <SplitFlapText text={WORDS[idx]} />
      <GlassButton size="sm" onClick={() => setIdx((i) => (i + 1) % WORDS.length)}>Flip board</GlassButton>
    </div>
  );
}
