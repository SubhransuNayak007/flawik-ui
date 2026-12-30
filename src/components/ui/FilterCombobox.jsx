import React, { useMemo, useState } from 'react';
import { Check, Search } from 'lucide-react';

const ITEMS = ['Miso (Tabby)', 'Nori (Tuxedo)', 'Oat (Calico)', 'Biscuit (Ginger)', 'Pebble (Grey)'];

/**
 * FilterCombobox — searchable inline option picker with live filtering and active check.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function FilterCombobox({ options = ITEMS }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(options[0]);
  const filtered = useMemo(
    () => options.filter((o) => o.toLowerCase().includes(query.toLowerCase())),
    [options, query]
  );

  return (
    <div className="w-full max-w-[280px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-3 py-2.5">
        <Search className="h-3.5 w-3.5 text-[var(--text-subtle)]" aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter cats..."
          className="w-full bg-transparent text-[13px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)]"
        />
      </div>
      <div className="max-h-40 overflow-y-auto p-1.5">
        {filtered.length === 0 ? (
          <p className="px-2 py-3 text-center text-[12px] text-[var(--text-subtle)]">No match</p>
        ) : (
          filtered.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setSelected(opt)}
              className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[13px] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
                selected === opt ? 'bg-[var(--component-accent)]/12 font-semibold text-[var(--component-accent)]' : 'text-[var(--text-primary)] hover:bg-[var(--sunken)]'
              }`}
            >
              <span>{opt}</span>
              {selected === opt && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
