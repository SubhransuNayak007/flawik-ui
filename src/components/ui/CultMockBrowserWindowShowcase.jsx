import React from 'react';
import CultMockBrowserWindow from './CultMockBrowserWindow';

export default function CultMockBrowserWindowShowcase() {
  return (
    <div className="flex items-center justify-center p-4">
      <CultMockBrowserWindow>
        <p className="text-[14px] font-semibold text-[var(--text-primary)]">Specimen 01</p>
        <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">
          Monochrome browser viewport framing live library documentation.
        </p>
      </CultMockBrowserWindow>
    </div>
  );
}
