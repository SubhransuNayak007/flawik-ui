import React, { useState } from 'react';
import TextScramble from './TextScramble';
import GlassButton from './GlassButton';

const PHRASES = ['FLAWIK SYSTEM', 'SUNLIT NAP 04', 'CAT PATROL OK'];

export default function TextScrambleShowcase() {
  const [idx, setIdx] = useState(0);
  const [tick, setTick] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 p-6">
      <div className="text-[28px] font-semibold tracking-tight text-[var(--text-primary)]">
        <TextScramble text={PHRASES[idx]} trigger={tick} />
      </div>
      <GlassButton
        variant="accent"
        size="sm"
        onClick={() => {
          setIdx((i) => (i + 1) % PHRASES.length);
          setTick((n) => n + 1);
        }}
      >
        Scramble text
      </GlassButton>
    </div>
  );
}
