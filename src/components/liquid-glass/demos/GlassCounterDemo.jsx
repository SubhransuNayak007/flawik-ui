import React, { useState } from 'react';
import { GlassTabs } from '../index';
import { GlassCounter } from '../glass-counter';

const PRESETS = [
  { value: '128', label: '128', num: 128 },
  { value: '518', label: '518', num: 518 },
  { value: '1969', label: '1,969', num: 1969 },
  { value: '3662', label: '3,662', num: 3662 },
];

export function GlassCounterDemo() {
  const [preset, setPreset] = useState('518');
  const current = PRESETS.find((p) => p.value === preset) || PRESETS[1];
  return (
    <div className="flex flex-col items-center gap-8 px-4">
      <div className="text-center">
        <p className="text-7xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
          <GlassCounter value={current.num} locales="en-US" />
        </p>
        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">Drum-rolled digit counter</p>
      </div>
      <GlassTabs
        aria-label="Counter target"
        size="md"
        value={preset}
        onValueChange={setPreset}
        options={PRESETS.map(({ value, label }) => ({ value, label }))}
      />
    </div>
  );
}
