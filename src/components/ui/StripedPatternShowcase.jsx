import React from 'react';
import StripedPattern from './StripedPattern';

export default function StripedPatternShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative flex h-52 w-full max-w-[360px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <StripedPattern spacing={14} className="absolute inset-0 [mask-image:radial-gradient(240px_circle_at_center,black,transparent)]" />
        <span className="relative z-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[16px] font-semibold text-[var(--text-primary)]">
          Striped Pattern
        </span>
      </div>
    </div>
  );
}
