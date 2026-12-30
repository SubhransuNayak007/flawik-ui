import React from 'react';
import SafariMockup from './SafariMockup';

export default function SafariMockupShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SafariMockup url="flawik.ui/components" className="max-w-[360px]">
        <div className="space-y-2.5">
          <div className="h-5 w-36 rounded-md bg-[var(--sunken)]" />
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3 text-[12px] font-semibold text-[var(--text-primary)]">Buttons</div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3 text-[12px] font-semibold text-[var(--text-primary)]">Glass UI</div>
          </div>
          <p className="text-[12px] text-[var(--text-secondary)]">Monochrome chrome framing live interactive widgets.</p>
        </div>
      </SafariMockup>
    </div>
  );
}
