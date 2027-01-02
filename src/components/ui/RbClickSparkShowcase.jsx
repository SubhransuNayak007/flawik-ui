import React from 'react';
import RbClickSpark from './RbClickSpark';

export default function RbClickSparkShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <RbClickSpark
        sparkColor="var(--component-accent, #007AFF)"
        sparkSize={12}
        sparkRadius={36}
        sparkCount={10}
        duration={480}
        ring
        className="flex h-64 w-full max-w-[460px] cursor-pointer select-none flex-col items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]"
      >
        <p className="text-sm font-semibold text-[var(--text-primary)]">Click anywhere for sparks</p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">Catnip-grade pointer bursts across the stage</p>
      </RbClickSpark>
    </div>
  );
}
