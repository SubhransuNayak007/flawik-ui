import React from 'react';

/**
 * TwentyFirstAvatarChip — crisp author attribution chip for library listings.
 * Adapted from serafimcloud/21st and shadcn-labs/startercn (MIT).
 */
export default function TwentyFirstAvatarChip() {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-1.5 pr-4 shadow-xs">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-[12px] font-semibold text-white">
        M
      </span>
      <div className="leading-tight">
        <p className="text-[12px] font-semibold text-[var(--text-primary)]">Miso</p>
        <p className="text-[10px] text-[var(--text-secondary)]">Curated block</p>
      </div>
    </div>
  );
}
