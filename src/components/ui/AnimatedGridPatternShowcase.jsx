import React from 'react';
import AnimatedGridPattern from './AnimatedGridPattern';

export default function AnimatedGridPatternShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative flex h-52 w-full max-w-[360px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <AnimatedGridPattern className="absolute inset-0" />
        <span className="relative z-10 rounded-xl bg-[var(--surface)]/85 px-3.5 py-1.5 text-[16px] font-semibold text-[var(--text-primary)] backdrop-blur-xs">
          Animated Grid
        </span>
      </div>
    </div>
  );
}
