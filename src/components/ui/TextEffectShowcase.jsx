import React, { useState } from 'react';
import TextEffect from './TextEffect';
import GlassButton from './GlassButton';

export default function TextEffectShowcase() {
  const [tick, setTick] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-6 text-center">
      <div className="max-w-[360px] text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
        <TextEffect text="Quiet paws across the sunlit wooden floor" replayKey={tick} />
      </div>
      <GlassButton size="sm" onClick={() => setTick((n) => n + 1)}>Replay words</GlassButton>
    </div>
  );
}
