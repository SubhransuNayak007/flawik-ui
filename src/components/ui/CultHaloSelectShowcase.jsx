import React, { useState } from 'react';
import CultHaloSelect from './CultHaloSelect';

export default function CultHaloSelectShowcase() {
  const [spot, setSpot] = useState('quiet');

  return (
    <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 p-6">
      <CultHaloSelect value={spot} onChange={setSpot} />
      <p className="text-[12px] text-[var(--text-secondary)]">Reading spot: {spot}</p>
    </div>
  );
}
