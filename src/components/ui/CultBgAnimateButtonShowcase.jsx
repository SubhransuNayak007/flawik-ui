import React, { useState } from 'react';
import CultBgAnimateButton from './CultBgAnimateButton';

export default function CultBgAnimateButtonShowcase() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <CultBgAnimateButton
          variant="accent"
          rounded="full"
          onClick={() => setClicks((c) => c + 1)}
        >
          Adopt a Cat
        </CultBgAnimateButton>
        <CultBgAnimateButton
          variant="monochrome"
          rounded="xl"
          size="lg"
          onClick={() => setClicks((c) => c + 1)}
        >
          Browse Archive
        </CultBgAnimateButton>
      </div>
      <p className="text-[12px] text-[var(--text-secondary)] tabular-nums">
        {clicks === 0 ? 'Click either button to test press state' : `Triggered ${clicks} ${clicks === 1 ? 'time' : 'times'}`}
      </p>
    </div>
  );
}
