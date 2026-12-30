import React, { useState } from 'react';
import { Check, Search } from 'lucide-react';

const ITEMS = [
  { id: 'c1', label: 'Open Components', kbd: 'G C' },
  { id: 'c2', label: 'Browse Icons', kbd: 'G I' },
  { id: 'c3', label: 'Explore Site Styles', kbd: 'G S' },
  { id: 'c4', label: 'Toggle Theme Polarity', kbd: 'T' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * TwentyFirstCommandMenu — crisp quick-action command menu with search
 * filter, keyboard shortcut caps, and execution feedback badge.
 * Inspired by serafimcloud/21st (MIT).
 */
export default function TwentyFirstCommandMenu({ className = '' }) {
  const [query, setQuery] = useState('');
  const [ran, setRan] = useState('');

  const list = ITEMS.filter((it) => it.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className={`w-full max-w-[380px] overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl ${className}`}>
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
        <Search className="h-4 w-4 text-[var(--text-subtle)]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a command..."
          aria-label="Filter commands"
          className={`min-w-0 flex-1 bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] ${FOCUS}`}
        />
        <kbd className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-subtle)]">
          Esc
        </kbd>
      </div>

      <div className="space-y-1 p-2">
        {list.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={() => setRan(it.label)}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--component-accent)]/10 hover:text-[var(--component-accent)] ${FOCUS}`}
          >
            <span>{it.label}</span>
            <kbd className="rounded border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
              {it.kbd}
            </kbd>
          </button>
        ))}
      </div>

      {ran && (
        <div className="flex items-center gap-1.5 border-t border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2 text-[11px] font-semibold text-[var(--component-accent)]">
          <Check className="h-3.5 w-3.5" />
          Ran: {ran}
        </div>
      )}
    </div>
  );
}
