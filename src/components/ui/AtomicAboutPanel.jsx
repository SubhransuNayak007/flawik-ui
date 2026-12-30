import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * AtomicAboutPanel — compact expanding studio colophon card.
 * Adapted from michellesijiama/atomicmotion-ui (MIT).
 */
export default function AtomicAboutPanel() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between text-[14px] font-semibold text-[var(--text-primary)]">
        <span>About this specimen</span>
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <p className="mt-2.5 border-t border-[var(--border)] pt-2.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
          Interactive motion prototypes distilled down to pure monochrome neutrals and one blue accent.
        </p>
      )}
    </div>
  );
}
