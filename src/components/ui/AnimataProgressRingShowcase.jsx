import React from 'react';
import AnimataProgressRing from './AnimataProgressRing';

export default function AnimataProgressRingShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6">
      <AnimataProgressRing />
      <span className="text-[11px] text-[var(--text-secondary)]">Click ring to step</span>
    </div>
  );
}
