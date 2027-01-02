import React, { useMemo, useState } from 'react';
import { BookOpen, Cat, Search, Sparkles } from 'lucide-react';

const GROUPS = [
  {
    label: 'Library',
    items: [
      { id: 'browse', label: 'Browse components', shortcut: 'G C', icon: BookOpen },
      { id: 'tokens', label: 'Inspect grey ramp', shortcut: 'G T', icon: Sparkles },
    ],
  },
  {
    label: 'Cats',
    items: [
      { id: 'mochi', label: 'Open Mochi’s nap log', shortcut: 'C M', icon: Cat },
      { id: 'biscuit', label: 'Check Biscuit’s treat jar', shortcut: 'C B', icon: Cat },
    ],
  },
];

/**
 * CossCommand — inline filterable command palette with grouped actions, keyboard nav, and footer.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossCommand({ groups = GROUPS }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastRun, setLastRun] = useState('');

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups
      .map((group) => ({
        ...group,
        items: q
          ? group.items.filter((item) => item.label.toLowerCase().includes(q))
          : group.items,
      }))
      .filter((group) => group.items.length > 0);
  }, [groups, query]);

  const flatItems = useMemo(
    () => filteredGroups.flatMap((group) => group.items),
    [filteredGroups]
  );

  const runItem = (item) => {
    setLastRun(item.label);
  };

  const handleKeyDown = (event) => {
    if (!flatItems.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = flatItems[activeIndex];
      if (target) runItem(target);
    }
  };

  let runningIndex = -1;

  return (
    <div
      data-slot="command"
      className="w-full max-w-[380px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm"
    >
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-3 py-2.5">
        <Search className="size-4 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
        <input
          type="text"
          value={query}
          aria-label="Filter commands"
          placeholder="Search library or cat actions…"
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          className="w-full bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        />
      </div>

      <div
        role="listbox"
        aria-label="Commands"
        data-slot="command-list"
        className="max-h-56 overflow-y-auto p-1.5"
      >
        {flatItems.length === 0 ? (
          <p data-slot="command-empty" className="py-6 text-center text-[13px] text-[var(--text-secondary)]">
            No matching commands.
          </p>
        ) : (
          filteredGroups.map((group) => (
            <div key={group.label} role="group" aria-label={group.label} data-slot="command-group" className="mb-1.5 last:mb-0">
              <div data-slot="command-group-label" className="px-2.5 py-1 text-[11px] font-semibold text-[var(--text-subtle)]">
                {group.label}
              </div>
              {group.items.map((item) => {
                runningIndex += 1;
                const currentIdx = runningIndex;
                const isActive = currentIdx === activeIndex;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    data-slot="command-item"
                    onMouseEnter={() => setActiveIndex(currentIdx)}
                    onClick={() => runItem(item)}
                    className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                      isActive
                        ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    <Icon
                      className={`size-4 shrink-0 ${isActive ? 'text-[var(--component-accent,#007AFF)]' : 'text-[var(--text-subtle)]'}`}
                      aria-hidden="true"
                    />
                    <span className="flex-1 truncate">{item.label}</span>
                    <kbd
                      data-slot="command-shortcut"
                      className="rounded bg-[var(--elevated)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--text-subtle)]"
                    >
                      {item.shortcut}
                    </kbd>
                  </button>
                );
              })}
            </div>
          ))
        )}
      </div>

      <div
        data-slot="command-footer"
        className="flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--elevated)] px-3 py-2 text-[11px] text-[var(--text-secondary)]"
      >
        <span>{lastRun ? `Ran: ${lastRun}` : 'Use arrows and Enter to run'}</span>
        <span>{flatItems.length} result{flatItems.length === 1 ? '' : 's'}</span>
      </div>
    </div>
  );
}
