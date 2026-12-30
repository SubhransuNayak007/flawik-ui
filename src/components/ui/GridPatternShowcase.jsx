import React from 'react';
import GridPattern from './GridPattern';

export default function GridPatternShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative flex h-52 w-full max-w-[360px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <GridPattern size={26} className="absolute inset-0 [mask-image:radial-gradient(240px_circle_at_center,black,transparent)]" />
        <span className="relative z-10 text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">Grid Pattern</span>
      </div>
    </div>
  );
}
