import React from 'react';

/**
 * CossFrame — nested architectural double-frame surface container.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossFrame() {
  return (
    <div className="w-full max-w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-1.5">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xs">
        <p className="text-[14px] font-semibold text-[var(--text-primary)]">Nested Frame</p>
        <p className="mt-1 text-[12px] text-[var(--text-secondary)]">Crisp inset header and surface hierarchy.</p>
      </div>
      <div className="px-3 py-2 text-[11px] font-mono text-[var(--text-subtle)]">Footer caption rail</div>
    </div>
  );
}
