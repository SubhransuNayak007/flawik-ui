import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import TextRoll from './TextRoll';
import GlassButton from './GlassButton';

export default function TextRollShowcase() {
  const [seed, setSeed] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 px-4">
      <TextRoll
        key={seed}
        text="Purr-fect motion"
        className="text-[32px] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[42px]"
      />
      <GlassButton variant="glass" size="sm" onClick={() => setSeed((s) => s + 1)}>
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Replay
      </GlassButton>
    </div>
  );
}
