import React, { useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronsUpDown, X } from 'lucide-react';

const BREEDS = [
  { value: 'tabby', label: 'Tabby' },
  { value: 'calico', label: 'Calico' },
  { value: 'tuxedo', label: 'Tuxedo' },
  { value: 'siamese', label: 'Siamese' },
  { value: 'tortoiseshell', label: 'Tortoiseshell' },
  { value: 'russian-blue', label: 'Russian Blue' },
];

/**
 * CossCombobox — searchable autocomplete select with keyboard navigation and clear button.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossCombobox({ items = BREEDS, placeholder = 'Choose a cat coat…' }) {
  const listboxId = useId();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => item.label.toLowerCase().includes(q));
  }, [items, query]);

  const selectItem = (item) => {
    setSelected(item);
    setQuery(item.label);
    setOpen(false);
  };

  const clearSelection = () => {
    setSelected(null);
    setQuery('');
    setActiveIndex(0);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(0);
      } else {
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (open && filtered.length) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (event.key === 'Enter' && open && filtered[activeIndex]) {
      event.preventDefault();
      selectItem(filtered[activeIndex]);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div data-slot="combobox" className="relative w-full max-w-[280px]">
      <div className="relative flex items-center">
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          value={query}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(null);
            setActiveIndex(0);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className="h-9 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] ps-3 pe-14 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear selection"
            onMouseDown={(e) => e.preventDefault()}
            onClick={clearSelection}
            className="absolute end-8 inline-flex size-6 cursor-pointer items-center justify-center rounded-md text-[var(--text-secondary)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          aria-label="Toggle options"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setOpen((v) => !v)}
          className="absolute end-1.5 inline-flex size-6 cursor-pointer items-center justify-center rounded-md text-[var(--text-secondary)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          <ChevronsUpDown className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          data-slot="combobox-list"
          className="absolute z-20 mt-1.5 max-h-52 w-full overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-md"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-2 text-center text-[12px] text-[var(--text-secondary)]">
              No coats match “{query}”.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const isHighlighted = idx === activeIndex;
              const isSelected = selected?.value === item.value;
              return (
                <li
                  key={item.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => selectItem(item)}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] ${
                    isHighlighted
                      ? 'bg-[var(--sunken)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  <span className="flex size-4 shrink-0 items-center justify-center">
                    {isSelected && (
                      <Check
                        className="size-3.5 text-[var(--component-accent,#007AFF)]"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className={isSelected ? 'font-semibold text-[var(--text-primary)]' : ''}>
                    {item.label}
                  </span>
                </li>
              );
            })
          )}
        </ul>
      )}
    </div>
  );
}
