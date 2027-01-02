import React from 'react';
import RbVariableProximity from './RbVariableProximity';

export default function RbVariableProximityShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[148px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <RbVariableProximity text="Move close to wake Miso" className="text-[24px]" />
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">
        Hover across the sentence to shift weight and scale by distance.
      </p>
    </div>
  );
}
