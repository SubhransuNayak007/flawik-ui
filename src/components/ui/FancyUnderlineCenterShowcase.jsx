import React from 'react';
import FancyUnderlineCenter from './FancyUnderlineCenter';

export default function FancyUnderlineCenterShowcase() {
  return (
    <div className="flex w-full max-w-[460px] flex-col items-center px-4">
      <div className="flex min-h-[150px] w-full flex-col items-center justify-center gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyUnderlineCenter className="text-[26px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          Moon Cat Index
        </FancyUnderlineCenter>
        <p className="text-[12px] text-[var(--text-secondary)]">
          Hover to expand underline from center
        </p>
      </div>
    </div>
  );
}
