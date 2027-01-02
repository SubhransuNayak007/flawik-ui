import React from 'react';
import AnimataDiagonalLines from './AnimataDiagonalLines';

export default function AnimataDiagonalLinesShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataDiagonalLines className="w-full max-w-md rounded-xl border border-[var(--border)] overflow-hidden" />
    </div>
  );
}
