import React, { useState } from 'react';
import CultOrganicCard from './CultOrganicCard';

export default function CultOrganicCardShowcase() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center gap-2 p-4">
      <CultOrganicCard onAction={() => setOpened((v) => !v)} />
      {opened && (
        <p className="text-[11.5px] font-semibold text-[var(--component-accent,#007AFF)]">
          Monograph selected
        </p>
      )}
    </div>
  );
}
