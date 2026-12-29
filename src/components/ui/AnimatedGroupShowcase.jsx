import React, { useState } from 'react';
import AnimatedGroup from './AnimatedGroup';
import GlassButton from './GlassButton';

const TILES = ['Miso', 'Nori', 'Mochi', 'Biscuit', 'Shadow', 'Clover'];
const PRESETS = ['slide', 'scale', 'blur', 'fade'];

export default function AnimatedGroupShowcase() {
  const [preset, setPreset] = useState('slide');
  const [seed, setSeed] = useState(0);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-4">
      <AnimatedGroup key={`${preset}-${seed}`} preset={preset} className="grid w-full max-w-[380px] grid-cols-3 gap-2.5">
        {TILES.map((name) => (
          <div
            key={name}
            className="grid h-16 place-items-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[13.5px] font-semibold text-[var(--text-primary)]"
          >
            {name}
          </div>
        ))}
      </AnimatedGroup>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {PRESETS.map((p) => (
          <GlassButton
            key={p}
            size="sm"
            variant={preset === p ? 'accent' : 'glass'}
            onClick={() => {
              setPreset(p);
              setSeed((s) => s + 1);
            }}
          >
            {p}
          </GlassButton>
        ))}
      </div>
    </div>
  );
}
