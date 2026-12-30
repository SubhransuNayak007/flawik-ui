import React from 'react';
import { Inbox } from 'lucide-react';

/**
 * CossEmptyState — calm minimal empty view with clear primary recovery action.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossEmptyState() {
  return (
    <div className="flex w-full max-w-[300px] flex-col items-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-8 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--sunken)] text-[var(--text-secondary)]">
        <Inbox className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-3 text-[15px] font-semibold text-[var(--text-primary)]">No cat notes yet</h3>
      <p className="mt-1 text-[12px] text-[var(--text-secondary)]">Start logging morning sill sessions here.</p>
      <button type="button" className="mt-4 rounded-xl bg-[var(--component-accent-fill)] px-4 py-1.5 text-[12px] font-semibold text-white">
        Create note
      </button>
    </div>
  );
}
