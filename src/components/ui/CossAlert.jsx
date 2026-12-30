import React from 'react';
import { Info } from 'lucide-react';

/**
 * CossAlert — crisp monochrome notification banner communicating intent via icon & weight.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossAlert() {
  return (
    <div role="status" className="flex w-full max-w-[360px] items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--component-accent)]" aria-hidden="true" />
      <div>
        <p className="text-[13px] font-semibold text-[var(--text-primary)]">Monochrome check passed</p>
        <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">Every UI token resolves strictly to neutral greys and Flawik blue.</p>
      </div>
    </div>
  );
}
