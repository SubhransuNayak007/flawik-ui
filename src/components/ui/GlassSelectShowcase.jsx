import React, { useState } from 'react';
import GlassSelect from './GlassSelect';

const OPTIONS = [
  { value: 'sunbeam', label: 'Sunny window sill' },
  { value: 'rug', label: 'Living room rug' },
  { value: 'box', label: 'Shipping box' },
  { value: 'chair', label: 'Reading chair' },
];

export default function GlassSelectShowcase() {
  const [spot, setSpot] = useState('sunbeam');
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4">
      <GlassSelect label="Favorite nap spot" options={OPTIONS} value={spot} onChange={setSpot} />
    </div>
  );
}
