import React, { useState } from 'react';
import InViewReveal from './InViewReveal';
import GlassButton from './GlassButton';

export default function InViewRevealShowcase() {
  const [tick, setTick] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <div className="grid w-full max-w-[340px] grid-cols-2 gap-2.5">
        {['Quiet sill', 'Warm rug', 'Fresh bowl', 'Wool nest'].map((label, i) => (
          <InViewReveal key={label} replayKey={`${tick}-${label}`} delay={i * 0.08}>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-4 text-center text-[13px] font-semibold text-[var(--text-primary)]">
              {label}
            </div>
          </InViewReveal>
        ))}
      </div>
      <GlassButton size="sm" onClick={() => setTick((n) => n + 1)}>Replay entrance</GlassButton>
    </div>
  );
}
