import React from 'react';
import CultHaloCard from './CultHaloCard';

export default function CultHaloCardShowcase() {
  return (
    <div className="flex items-center justify-center p-6">
      <CultHaloCard title="Moon Cat Notes" subtitle="Catalog entry 09 · Archive shelf">
        <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
          Sleeps near the south window from 14:00 to 17:00. Prefers monochrome cushions and quiet rooms.
        </p>
      </CultHaloCard>
    </div>
  );
}
