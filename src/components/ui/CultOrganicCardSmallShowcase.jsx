import React, { useState } from 'react';
import CultOrganicCardSmall from './CultOrganicCardSmall';

export default function CultOrganicCardSmallShowcase() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center gap-2 p-6">
      <CultOrganicCardSmall onClick={() => setClicks((c) => c + 1)} />
      {clicks > 0 && (
        <p className="text-[11.5px] text-[var(--text-secondary)] tabular-nums">Opened {clicks}×</p>
      )}
    </div>
  );
}
