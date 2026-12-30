import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

/**
 * FumaPagePager — bottom docs Previous/Next article navigation pair.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaPagePager() {
  return (
    <div className="grid w-full max-w-[380px] grid-cols-2 gap-3">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-left">
        <p className="inline-flex items-center gap-1 text-[11px] text-[var(--text-subtle)]"><ArrowLeft className="h-3 w-3" aria-hidden="true" /> Previous</p>
        <p className="mt-1 text-[13px] font-semibold text-[var(--text-primary)]">Tokens</p>
      </div>
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-right">
        <p className="inline-flex items-center justify-end gap-1 text-[11px] text-[var(--text-subtle)]">Next <ArrowRight className="h-3 w-3" aria-hidden="true" /></p>
        <p className="mt-1 text-[13px] font-semibold text-[var(--component-accent)]">Motion rules</p>
      </div>
    </div>
  );
}
