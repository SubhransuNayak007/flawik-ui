import React from 'react';
import InteractiveLensCard from './InteractiveLensCard';

export default function InteractiveLensCardShowcase() {
  return (
    <div className="flex w-full flex-col items-center gap-3 px-4 py-4">
      <InteractiveLensCard zoom={1.85} lensSize={116} />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Move the pointer across the curve to inspect hairlines at 1.85x zoom.
      </p>
    </div>
  );
}
