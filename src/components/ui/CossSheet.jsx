import React, { useState } from 'react';
import { X } from 'lucide-react';

/**
 * CossSheet — crisp inline side-sheet drawer toggling smoothly open and closed.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossSheet() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative flex h-44 w-full max-w-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]">
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-[var(--component-accent-fill)] px-3.5 py-1.5 text-[12px] font-semibold text-white">Open sheet</button>
      {open && (
        <div className="absolute inset-y-0 right-0 flex w-48 flex-col justify-between border-l border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">Inspector</span>
              <button type="button" aria-label="Close sheet" onClick={() => setOpen(false)}><X className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" /></button>
            </div>
            <p className="mt-2 text-[11px] text-[var(--text-secondary)]">Edit tokens and spacing inside this drawer panel.</p>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="rounded-lg bg-[var(--sunken)] py-1.5 text-[11px] font-semibold text-[var(--text-primary)]">Done</button>
        </div>
      )}
    </div>
  );
}
