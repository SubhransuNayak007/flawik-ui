import React from 'react';

/**
 * AtomicStageCard — clean centered showcase pedestal frame with bottom caption rail.
 * Adapted from michellesijiama/atomicmotion-ui (MIT).
 */
export default function AtomicStageCard() {
  return (
    <div className="w-[300px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="flex h-32 items-center justify-center bg-[var(--sunken)]">
        <div className="h-12 w-12 rounded-2xl bg-[var(--component-accent-fill)] shadow-md" />
      </div>
      <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-3 text-[12px]">
        <span className="font-semibold text-[var(--text-primary)]">Stage pedestal</span>
        <span className="font-mono text-[var(--text-subtle)]">v1</span>
      </div>
    </div>
  );
}
