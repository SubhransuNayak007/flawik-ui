import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

/**
 * KokonutAiDiffReview — inline AI patch review card with Accept/Reject state buttons.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiDiffReview() {
  const [status, setStatus] = useState('pending');
  return (
    <div className="w-full max-w-[350px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--sunken)] px-3.5 py-2">
        <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">GlassProgress.jsx</span>
        <span className="text-[11px] font-semibold text-[var(--component-accent)] capitalize">{status}</span>
      </div>
      <div className="space-y-1 p-3 font-mono text-[11px]">
        <div className="rounded bg-[var(--sunken)] px-2 py-1 text-[var(--text-subtle)] line-through">- transition: width 0.3s;</div>
        <div className="rounded bg-[var(--component-accent)]/12 px-2 py-1 text-[var(--text-primary)]">+ transform: scaleX(0.72);</div>
      </div>
      <div className="flex gap-2 border-t border-[var(--border)] p-3">
        <button
          type="button"
          onClick={() => setStatus('accepted')}
          className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-[var(--component-accent-fill)] py-1.5 text-[12px] font-semibold text-white"
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" /> Accept
        </button>
        <button
          type="button"
          onClick={() => setStatus('rejected')}
          className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] py-1.5 text-[12px] font-semibold text-[var(--text-primary)]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" /> Reject
        </button>
      </div>
    </div>
  );
}
