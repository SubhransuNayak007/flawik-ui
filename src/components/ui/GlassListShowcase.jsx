import React, { useState } from 'react';
import GlassList from './GlassList';

const ROWS = [
  { id: 'miso', title: 'Miso', meta: 'East windowsill, asleep' },
  { id: 'nori', title: 'Nori', meta: 'Bookshelf ledge, alert' },
  { id: 'mochi', title: 'Mochi', meta: 'Cardboard box, purring' },
];

export default function GlassListShowcase() {
  const [selected, setSelected] = useState('miso');
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4">
      <GlassList items={ROWS} onSelect={setSelected} />
      <p className="text-[12px] text-[var(--text-subtle)]">
        Selected: <span className="font-semibold text-[var(--text-primary)]">{selected}</span>
      </p>
    </div>
  );
}
