import React, { useState } from 'react';
import CultHaloToggleGroup from './CultHaloToggleGroup';

export default function CultHaloToggleGroupShowcase() {
  const [range, setRange] = useState('week');

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-6">
      <CultHaloToggleGroup defaultValue={range} onChange={setRange} />
      <p className="text-[12px] text-[var(--text-secondary)]">Showing {range}ly cat naps</p>
    </div>
  );
}
