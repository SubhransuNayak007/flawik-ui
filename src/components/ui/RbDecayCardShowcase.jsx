import React from 'react';
import RbDecayCard from './RbDecayCard';

export default function RbDecayCardShowcase() {
  return (
    <div className="flex w-full flex-col items-center gap-3 px-4">
      <RbDecayCard />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Hover the card to warp its paper grain.
      </p>
    </div>
  );
}
