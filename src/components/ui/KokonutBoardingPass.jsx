import React from 'react';

/**
 * KokonutBoardingPass — monochrome perforated pass card using playful library copy.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutBoardingPass() {
  return (
    <div className="w-[310px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-md">
      <div className="flex items-baseline justify-between">
        <div>
          <p className="text-[11px] text-[var(--text-subtle)]">From</p>
          <p className="font-mono text-[22px] font-semibold text-[var(--text-primary)]">RUG</p>
        </div>
        <span className="font-mono text-[12px] font-semibold text-[var(--component-accent)]">NAP 04</span>
        <div className="text-right">
          <p className="text-[11px] text-[var(--text-subtle)]">To</p>
          <p className="font-mono text-[22px] font-semibold text-[var(--text-primary)]">SIL</p>
        </div>
      </div>
      <div className="my-4 border-t border-dashed border-[var(--border-strong)]" />
      <div className="flex justify-between text-[12px]">
        <span className="font-semibold text-[var(--text-primary)]">Miso</span>
        <span className="font-mono text-[var(--text-secondary)]">Seat 01A</span>
      </div>
    </div>
  );
}
