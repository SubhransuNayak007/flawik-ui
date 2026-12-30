import React from 'react';
import { Search } from 'lucide-react';

/**
 * TwentyFirstCmdPill — compact search trigger bar showing Cmd+K keycap hint.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstCmdPill() {
  return (
    <button
      type="button"
      className="flex w-[260px] items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[13px] text-[var(--text-secondary)] shadow-xs hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
    >
      <span className="inline-flex items-center gap-2">
        <Search className="h-3.5 w-3.5" aria-hidden="true" />
        Quick jump...
      </span>
      <kbd className="rounded border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-primary)]">
        Cmd+K
      </kbd>
    </button>
  );
}
