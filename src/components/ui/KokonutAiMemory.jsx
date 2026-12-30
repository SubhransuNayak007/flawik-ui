import React, { useState } from 'react';
import { X } from 'lucide-react';

const START = ['Prefers SF Pro', 'Pure greyscale + blue', 'Cat demo copy'];

/**
 * KokonutAiMemory — compact memory pill card letting users forget or restore saved facts.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiMemory() {
  const [facts, setFacts] = useState(START);
  return (
    <div className="w-full max-w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">Saved memory</span>
        {facts.length < START.length && (
          <button type="button" onClick={() => setFacts(START)} className="text-[11px] font-semibold text-[var(--component-accent)]">
            Restore all
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {facts.map((f) => (
          <span key={f} className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1 text-[12px] text-[var(--text-primary)]">
            {f}
            <button type="button" aria-label={`Remove ${f}`} onClick={() => setFacts((prev) => prev.filter((x) => x !== f))}>
              <X className="h-3 w-3 text-[var(--text-secondary)] hover:text-[var(--text-primary)]" aria-hidden="true" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
