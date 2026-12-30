import React, { useState } from 'react';
import { Search } from 'lucide-react';

const DOCS = ['Getting started', 'Design tokens', 'Liquid glass', 'Accessibility'];

/**
 * FumaSearchDialog — compact inline docs search bar filtering sections live.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaSearchDialog() {
  const [q, setQ] = useState('');
  const hits = DOCS.filter((d) => d.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="w-full max-w-[300px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-md">
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-3 py-2">
        <Search className="h-3.5 w-3.5 text-[var(--text-subtle)]" aria-hidden="true" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search docs..." className="w-full bg-transparent text-[13px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)]" />
      </div>
      <div className="p-1.5">
        {hits.map((h) => (
          <div key={h} className="rounded-lg px-2.5 py-1.5 text-[12px] text-[var(--text-primary)] hover:bg-[var(--sunken)]">{h}</div>
        ))}
      </div>
    </div>
  );
}
