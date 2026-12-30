import React, { useMemo, useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';

const ACTIONS = [
  { id: '1', label: 'Open nap schedule', shortcut: 'N' },
  { id: '2', label: 'Switch to dark mode', shortcut: 'D' },
  { id: '3', label: 'Inspect liquid glass', shortcut: 'G' },
  { id: '4', label: 'Copy CSS tokens', shortcut: 'C' },
];

/**
 * KokonutActionSearch — fast command search bar filtering keyboard-labeled actions.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutActionSearch() {
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState('');
  const rows = useMemo(() => ACTIONS.filter((a) => a.label.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div className="w-full max-w-[330px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-md">
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
        <Search className="h-4 w-4 text-[var(--text-subtle)]" aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search actions..."
          className="w-full bg-transparent text-[13px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)]"
        />
      </div>
      <div className="p-1.5">
        {rows.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setPicked(r.label)}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          >
            <span className="inline-flex items-center gap-2">
              <ArrowRight className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />
              {r.label}
            </span>
            <kbd className="rounded border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
              {r.shortcut}
            </kbd>
          </button>
        ))}
      </div>
      {picked && <p className="border-t border-[var(--border)] bg-[var(--sunken)] px-3.5 py-2 text-[11px] font-semibold text-[var(--component-accent)]">Ran: {picked}</p>}
    </div>
  );
}
