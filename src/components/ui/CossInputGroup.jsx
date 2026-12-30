import React, { useState } from 'react';

/**
 * CossInputGroup — prefix/suffix bordered input group framing domain text cleanly.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossInputGroup() {
  const [slug, setSlug] = useState('miso');
  return (
    <div className="flex w-full max-w-[300px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs focus-within:border-[var(--component-accent)]">
      <span className="border-r border-[var(--border)] bg-[var(--sunken)] px-3 py-2 font-mono text-[12px] text-[var(--text-secondary)]">https://</span>
      <input value={slug} onChange={(e) => setSlug(e.target.value)} aria-label="Subdomain" className="min-w-0 flex-1 bg-transparent px-3 py-2 font-mono text-[12px] text-[var(--text-primary)] outline-none" />
      <span className="border-l border-[var(--border)] bg-[var(--sunken)] px-3 py-2 font-mono text-[12px] text-[var(--text-secondary)]">.ui</span>
    </div>
  );
}
