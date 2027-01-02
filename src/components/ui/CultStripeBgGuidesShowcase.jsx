import React from 'react';
import CultStripeBgGuides from './CultStripeBgGuides';

export default function CultStripeBgGuidesShowcase() {
  return (
    <div className="h-[240px] w-full max-w-[460px] p-4">
      <CultStripeBgGuides columnCount={5}>
        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
          <p className="text-[15px] font-semibold text-[var(--text-primary)]">
            Architectural Column Guides
          </p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
            Subtle vertical rules with traveling blue beam accents.
          </p>
        </div>
      </CultStripeBgGuides>
    </div>
  );
}
