import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';

/**
 * TopBanner — dismissible announcement strip with crisp action link and restore control.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function TopBanner({ message = '409 site styles are now live in /styles', actionLabel = 'Explore' }) {
  const [open, setOpen] = useState(true);
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        Restore banner
      </button>
    );
  }
  return (
    <div className="flex w-full max-w-[400px] items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 shadow-sm">
      <div className="flex min-w-0 items-center gap-2">
        <Sparkles className="h-4 w-4 shrink-0 text-[var(--component-accent)]" aria-hidden="true" />
        <span className="truncate text-[13px] font-medium text-[var(--text-primary)]">{message}</span>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="text-[12px] font-semibold text-[var(--component-accent)]">{actionLabel}</span>
        <button
          type="button"
          aria-label="Dismiss banner"
          onClick={() => setOpen(false)}
          className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
