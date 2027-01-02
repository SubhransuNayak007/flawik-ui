import React from 'react';
import FancyUnderlineToBackground from './FancyUnderlineToBackground';

export default function FancyUnderlineToBackgroundShowcase() {
  return (
    <div className="flex w-full max-w-[460px] flex-col items-center px-4">
      <div className="flex min-h-[150px] w-full flex-col items-center justify-center gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyUnderlineToBackground
          targetTextColor="var(--text-inverse, #ffffff)"
          className="text-[26px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
        >
          Flawik Catalog
        </FancyUnderlineToBackground>
        <p className="text-[12px] text-[var(--text-secondary)]">
          Hover to fill background from the underline
        </p>
      </div>
    </div>
  );
}
