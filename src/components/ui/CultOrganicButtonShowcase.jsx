import React, { useState } from 'react';
import CultOrganicButton from './CultOrganicButton';

export default function CultOrganicButtonShowcase() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <CultOrganicButton label="Explore Cats" variant="primary" onClick={() => setCount((c) => c + 1)} />
        <CultOrganicButton label="Read Notes" variant="accent" onClick={() => setCount((c) => c + 1)} />
        <CultOrganicButton label="Index" variant="secondary" size="sm" onClick={() => setCount((c) => c + 1)} />
      </div>
      <p className="text-[12px] text-[var(--text-secondary)] tabular-nums">
        {count === 0 ? 'Contoured organic silhouette buttons' : `Clicked ${count} ${count === 1 ? 'time' : 'times'}`}
      </p>
    </div>
  );
}
