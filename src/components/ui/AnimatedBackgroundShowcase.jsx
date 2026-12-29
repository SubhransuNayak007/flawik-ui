import React, { useState } from 'react';
import AnimatedBackground from './AnimatedBackground';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'naps', label: 'Naps' },
  { id: 'patrol', label: 'Patrol' },
  { id: 'treats', label: 'Treats' },
];

export default function AnimatedBackgroundShowcase() {
  const [selected, setSelected] = useState('overview');
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <AnimatedBackground items={TABS} defaultValue={selected} onChange={setSelected} />
      <p className="text-[13px] text-[var(--text-secondary)]">
        Active room: <span className="font-semibold text-[var(--text-primary)]">{TABS.find((t) => t.id === selected)?.label}</span>
      </p>
    </div>
  );
}
