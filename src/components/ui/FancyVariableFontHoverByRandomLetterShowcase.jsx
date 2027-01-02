import React from 'react';
import FancyVariableFontHoverByRandomLetter from './FancyVariableFontHoverByRandomLetter';

export default function FancyVariableFontHoverByRandomLetterShowcase() {
  return (
    <div className="flex w-full max-w-[480px] flex-col items-center px-4">
      <div className="flex min-h-[150px] w-full flex-col items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyVariableFontHoverByRandomLetter
          label="Nori Naps Here"
          fromFontVariationSettings="'wght' 300"
          toFontVariationSettings="'wght' 800"
          className="cursor-pointer text-[30px] tracking-[-0.03em] text-[var(--text-primary)]"
        />
        <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
          Hover to vary letter weights in random order
        </p>
      </div>
    </div>
  );
}
