import React, { useState } from 'react';
import AnimatedNumber from './AnimatedNumber';
import GlassButton from './GlassButton';

export default function AnimatedNumberShowcase() {
  const [purrs, setPurrs] = useState(1248);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 p-6">
      <div className="text-center">
        <p className="text-[13px] text-[var(--text-secondary)]">Daily purr count</p>
        <div className="mt-1 text-[48px] font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:text-[56px]">
          <AnimatedNumber value={purrs} />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <GlassButton size="sm" onClick={() => setPurrs((n) => Math.max(0, n - 250))}>-250</GlassButton>
        <GlassButton variant="accent" size="sm" onClick={() => setPurrs((n) => n + 500)}>+500</GlassButton>
      </div>
    </div>
  );
}
