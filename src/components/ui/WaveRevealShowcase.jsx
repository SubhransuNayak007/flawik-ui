import React, { useState } from 'react';
import WaveReveal from './WaveReveal';
import GlassButton from './GlassButton';

export default function WaveRevealShowcase() {
  const [tick, setTick] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 p-6">
      <WaveReveal text="Quiet Paws" replayKey={tick} className="text-[40px] tracking-[-0.03em] text-[var(--text-primary)]" />
      <GlassButton size="sm" onClick={() => setTick((n) => n + 1)}>Replay wave</GlassButton>
    </div>
  );
}
