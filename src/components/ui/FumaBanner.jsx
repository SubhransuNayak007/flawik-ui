import React, { useState } from 'react';
import { X } from 'lucide-react';

/**
 * FumaBanner — crisp documentation top bar announcement with dismiss and restore.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaBanner() {
  const [open, setOpen] = useState(true);
  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)]">
        Show docs banner
      </button>
    );
  }
  return (
    <div className="flex w-full max-w-[390px] items-center justify-between gap-3 rounded-xl bg-[var(--component-accent-fill)] px-4 py-2 text-[12px] font-semibold text-white">
      <span>Flawik docs v5.0 is now monochrome with blue focus accents.</span>
      <button type="button" aria-label="Dismiss" onClick={() => setOpen(false)} className="shrink-0 opacity-85 hover:opacity-100">
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
