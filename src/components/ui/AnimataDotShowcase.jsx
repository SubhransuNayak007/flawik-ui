import React from 'react';
import AnimataDot from './AnimataDot';

export default function AnimataDotShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataDot className="w-full max-w-md rounded-xl border border-[var(--border)] overflow-hidden" />
    </div>
  );
}
