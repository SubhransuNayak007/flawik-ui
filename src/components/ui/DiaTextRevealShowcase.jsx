import React, { useState } from 'react';
import DiaTextReveal from './DiaTextReveal';
import GlassButton from './GlassButton';

export default function DiaTextRevealShowcase() {
  const [tick, setTick] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-6 text-center">
      <DiaTextReveal
        text="Built for quiet speed"
        replayKey={tick}
        className="text-[32px] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[38px]"
      />
      <GlassButton size="sm" onClick={() => setTick((n) => n + 1)}>Replay reveal</GlassButton>
    </div>
  );
}
