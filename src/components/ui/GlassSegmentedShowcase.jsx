import React, { useState } from 'react';
import GlassSegmented from './GlassSegmented';

const OPTIONS = [
  { value: 'day', label: 'Day nap' },
  { value: 'dusk', label: 'Dusk zoom' },
  { value: 'night', label: 'Night loaf' },
];

export default function GlassSegmentedShowcase() {
  const [mode, setMode] = useState('day');
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4">
      <GlassSegmented options={OPTIONS} value={mode} onChange={setMode} />
      <p className="text-[12.5px] text-[var(--text-subtle)]">
        Current rhythm: <span className="font-semibold text-[var(--text-primary)]">{OPTIONS.find((o) => o.value === mode)?.label}</span>
      </p>
    </div>
  );
}
