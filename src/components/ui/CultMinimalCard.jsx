import React from 'react';

/**
 * CultMinimalCard — ultra-clean framed specimen card relying on hairline borders and spacing.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultMinimalCard() {
  return (
    <div className="w-[290px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-sm">
      <div className="flex h-28 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--sunken)] font-mono text-[12px] text-[var(--text-secondary)]">
        Specimen 09
      </div>
      <div className="px-2 pb-2 pt-3">
        <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Quiet surface</h3>
        <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">Double-radius nesting with balanced padding.</p>
      </div>
    </div>
  );
}
