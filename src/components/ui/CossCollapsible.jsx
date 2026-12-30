import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * CossCollapsible — lightweight expandable card panel revealing secondary notes.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossCollapsible() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between text-[13px] font-semibold text-[var(--text-primary)]">
        <span>Release notes</span>
        <ChevronDown className={`h-4 w-4 text-[var(--text-secondary)] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && <p className="mt-2.5 border-t border-[var(--border)] pt-2.5 text-[12px] text-[var(--text-secondary)]">Added 1,969 extracted animated icons and verified zero monochrome violations.</p>}
    </div>
  );
}
