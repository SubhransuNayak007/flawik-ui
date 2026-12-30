import React from 'react';
import DotPattern from './DotPattern';

export default function DotPatternShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative flex h-52 w-full max-w-[360px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <DotPattern gap={18} radius={1.4} className="absolute inset-0 opacity-75 [mask-image:radial-gradient(220px_circle_at_center,black,transparent)]" />
        <span className="relative z-10 text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">Dot Pattern</span>
      </div>
    </div>
  );
}
