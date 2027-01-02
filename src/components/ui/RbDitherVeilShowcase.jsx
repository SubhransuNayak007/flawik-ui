import React from 'react';
import RbDitherVeil from './RbDitherVeil';

export default function RbDitherVeilShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[400px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A]">
        <RbDitherVeil pixelSize={4} revealRadius={68} rimColor="#007AFF" />
        <p className="pointer-events-none absolute inset-x-0 bottom-2.5 text-center text-[11px] font-medium text-neutral-300">
          Move pointer to reveal · click for shockwave
        </p>
      </div>
    </div>
  );
}
