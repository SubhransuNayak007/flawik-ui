import React, { useMemo, useState } from 'react';
import { Clock, Search, X } from 'lucide-react';

export interface SmartSearchItem {
  id: string;
  title: string;
  category: 'Buttons' | 'Text' | 'Cards' | 'Cats';
}

export interface SmartSearchBarProps {
  items?: SmartSearchItem[];
  onSelect?: (item: SmartSearchItem) => void;
  className?: string;
}

const DEFAULT_ITEMS: SmartSearchItem[] = [
  { id: '1', title: 'Click Spark Stage', category: 'Buttons' },
  { id: '2', title: 'Electric Border Button', category: 'Buttons' },
  { id: '3', title: 'True Focus Headline', category: 'Text' },
  { id: '4', title: 'Curved Marquee Text', category: 'Text' },
  { id: '5', title: 'Tilted Depth Card', category: 'Cards' },
  { id: '6', title: 'Reflective Sheen Card', category: 'Cards' },
  { id: '7', title: 'Tabby Window Log', category: 'Cats' },
  { id: '8', title: 'Catnip Shelf Tracker', category: 'Cats' },
];

const FILTERS = ['All', 'Buttons', 'Text', 'Cards', 'Cats'] as const;

function highlightMatch(text: string, query: string) {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.trim().toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded bg-[var(--component-accent,#007aff)]/15 px-0.5 text-[var(--text-primary)]">
        {text.slice(idx, idx + query.trim().length)}
      </mark>
      {text.slice(idx + query.trim().length)}
    </>
  );
}

export default function SmartSearchBar({
  items = DEFAULT_ITEMS,
  onSelect,
  className = '',
}: SmartSearchBarProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [recents, setRecents] = useState<string[]>(['True Focus Headline', 'Tabby Window Log']);
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catOk = filter === 'All' || item.category === filter;
      const textOk = !q || item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [filter, items, query]);

  const choose = (item: SmartSearchItem) => {
    onSelect?.(item);
    setRecents((prev) => [item.title, ...prev.filter((r) => r !== item.title)].slice(0, 3));
    setQuery(item.title);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      choose(filtered[activeIdx]);
    } else if (e.key === 'Escape') {
      setQuery('');
    }
  };

  return (
    <div className={`w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm ${className}`}>
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
        <Search className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search components or cats"
          aria-label="Search components"
          className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] outline-none"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery('')}
            className="rounded-md p-1 text-[var(--text-subtle)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-[var(--border)] px-3.5 py-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFilter(f);
              setActiveIdx(0);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              filter === f
                ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                : 'bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {!query && recents.length > 0 && (
        <div className="border-b border-[var(--border)] px-3.5 py-2">
          <p className="mb-1 text-[11px] font-semibold text-[var(--text-subtle)]">Recent</p>
          <div className="flex flex-wrap gap-1.5">
            {recents.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setQuery(r)}
                className="inline-flex items-center gap-1 rounded-md bg-[var(--elevated)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)] outline-none hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <Clock className="h-3 w-3" aria-hidden="true" />
                <span>{r}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <ul role="listbox" className="max-h-48 overflow-y-auto p-1.5">
        {filtered.length === 0 ? (
          <li className="px-3 py-6 text-center text-[13px] text-[var(--text-secondary)]">
            No matches found.
          </li>
        ) : (
          filtered.map((item, idx) => (
            <li key={item.id}>
              <button
                type="button"
                role="option"
                aria-selected={idx === activeIdx}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => choose(item)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                  idx === activeIdx ? 'bg-[var(--sunken)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                <span className="font-semibold text-[var(--text-primary)]">
                  {highlightMatch(item.title, query)}
                </span>
                <span className="text-[11px] text-[var(--text-subtle)]">{item.category}</span>
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
