import React, { useState } from 'react';
import CultGlowButton from './CultGlowButton';

export default function CultGlowButtonShowcase() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <CultGlowButton
        text="Adopt a cat"
        onClick={() => setClicks((c) => c + 1)}
      />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Hover to track the spotlight{clicks > 0 ? ` (${clicks} clicked)` : ''}
      </p>
    </div>
  );
}
