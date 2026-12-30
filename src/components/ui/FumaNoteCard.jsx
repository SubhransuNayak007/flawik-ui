import React from 'react';
import { Info } from 'lucide-react';

/**
 * FumaNoteCard — understated docs callout card highlighting an important guideline.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaNoteCard() {
  return (
    <div className="w-full max-w-[350px] rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-4">
      <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--text-primary)]">
        <Info className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />
        Accessibility tip
      </div>
      <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
        Keep instant focus-visible outlines on every button, input, and disclosure trigger.
      </p>
    </div>
  );
}
