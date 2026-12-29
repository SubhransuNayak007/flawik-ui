import React from 'react';
import GlassTable from './GlassTable';

const COLS = [
  { key: 'cat', label: 'Cat' },
  { key: 'spot', label: 'Favorite spot' },
  { key: 'mood', label: 'Mood' },
];

const ROWS = [
  { id: 1, cat: 'Miso', spot: 'East windowsill', mood: 'Asleep' },
  { id: 2, cat: 'Nori', spot: 'Library shelf', mood: 'Alert' },
  { id: 3, cat: 'Mochi', spot: 'Cardboard box', mood: 'Purring' },
];

export default function GlassTableShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <GlassTable columns={COLS} rows={ROWS} />
    </div>
  );
}
