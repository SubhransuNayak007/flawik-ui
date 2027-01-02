import React from 'react';
import RbHalftoneReveal from './RbHalftoneReveal';

export default function RbHalftoneRevealShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="h-64 w-full max-w-[420px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <RbHalftoneReveal cellSize={7} revealRadius={96} wander clickBurst />
      </div>
    </div>
  );
}
