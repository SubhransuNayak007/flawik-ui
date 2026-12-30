import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { GlassButton } from '../index';
import { sweepPage } from '../glass-sweep';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

const PALETTES = {
  ocean: ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff'],
  emerald: ['#009646', '#35ba00', '#8ceb5a', '#c4ff78'],
  sunset: ['#b4234a', '#ff375f', '#ff8c69', '#ffe0b2'],
};

export function GlassWaveCanvasDemo() {
  const [tone, setTone] = useState('ocean');
  const [sweeps, setSweeps] = useState(0);

  const run = () => {
    sweepPage({
      from: 'top',
      colors: PALETTES[tone],
      change: () => setSweeps((n) => n + 1),
    });
  };

  return (
    <div className="relative isolate flex h-72 w-full max-w-xl flex-col items-center justify-center gap-5 px-4">
      <LiquidGlassGridBackdrop />
      <div className="flex items-center gap-2">
        {Object.keys(PALETTES).map((k) => (
          <GlassButton
            key={k}
            size="sm"
            material={tone === k ? 'tinted' : 'clear'}
            className={tone === k ? 'bg-neutral-900 capitalize text-white dark:bg-white dark:text-neutral-900' : 'capitalize'}
            onClick={() => setTone(k)}
          >
            {k}
          </GlassButton>
        ))}
      </div>
      <GlassButton
        size="lg"
        material="tinted"
        className="bg-[#0a6cff] text-white"
        icon={<Play className="size-4" aria-hidden="true" />}
        iconPosition="start"
        onClick={run}
      >
        Trigger wave ({sweeps})
      </GlassButton>
    </div>
  );
}
