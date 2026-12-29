import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import TypingAnimation from './TypingAnimation';
import GlassButton from './GlassButton';

export default function TypingAnimationShowcase() {
  const [seed, setSeed] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 px-4">
      <TypingAnimation
        key={seed}
        text="Miso found a sunny box."
        className="text-[26px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[34px]"
      />
      <GlassButton variant="glass" size="sm" onClick={() => setSeed((s) => s + 1)}>
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Replay
      </GlassButton>
    </div>
  );
}
