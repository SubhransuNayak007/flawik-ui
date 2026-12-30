import React, { useId, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search, ArrowRight, CornerDownLeft, Palette, Sparkles, Layers, Sun, Moon, Monitor, ArrowLeft } from 'lucide-react';

const ROOT_ITEMS = [
  { id: 'theme', group: 'Quick actions', label: 'Switch appearance...', kbd: 'T', Icon: Palette, sub: 'theme' },
  { id: 'styles', group: 'Quick actions', label: 'Open Styles catalog', kbd: 'S', Icon: Sparkles },
  { id: 'icons', group: 'Navigation', label: 'Browse 55,417 icons', kbd: 'I', Icon: Layers },
  { id: 'elements', group: 'Navigation', label: 'Jump to Liquid Glass', kbd: 'G', Icon: ArrowRight },
];

const THEME_ITEMS = [
  { id: 'light', group: 'Appearance', label: 'Light paper theme', Icon: Sun },
  { id: 'dark', group: 'Appearance', label: 'Dark obsidian theme', Icon: Moon },
  { id: 'system', group: 'Appearance', label: 'Match system preference', Icon: Monitor },
];

/**
 * MagneticCommandPalette — Apple/Linear-grade fuzzy command palette with shared layoutId
 * keyboard selection bar, nested drill-in pages, and instant execution toast.
 */
export default function MagneticCommandPalette({ className = '' }) {
  const layoutId = useId();
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const [page, setPage] = useState('root');
  const [activeIdx, setActiveIdx] = useState(0);
  const [toast, setToast] = useState('');

  const source = page === 'theme' ? THEME_ITEMS : ROOT_ITEMS;
  const filtered = useMemo(
    () => source.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
    [source, query]
  );

  const clampedIdx = filtered.length === 0 ? 0 : Math.min(activeIdx, filtered.length - 1);

  const runItem = (item) => {
    if (item.sub) {
      setPage(item.sub);
      setQuery('');
      setActiveIdx(0);
      return;
    }
    setToast(`Executed: ${item.label}`);
    window.setTimeout(() => setToast(''), 2200);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[clampedIdx]) {
      e.preventDefault();
      runItem(filtered[clampedIdx]);
    } else if (e.key === 'Escape' && page !== 'root') {
      e.preventDefault();
      setPage('root');
      setQuery('');
      setActiveIdx(0);
    }
  };

  return (
    <div className={`w-full max-w-[430px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl ${className}`}>
      <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
        {page !== 'root' ? (
          <button
            type="button"
            aria-label="Back to root commands"
            onClick={() => { setPage('root'); setQuery(''); setActiveIdx(0); }}
            className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--sunken)] text-[var(--text-primary)] hover:text-[var(--component-accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : (
          <Search className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
        )}
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setActiveIdx(0); }}
          onKeyDown={onKeyDown}
          placeholder={page === 'theme' ? 'Choose appearance...' : 'Type a command or search...'}
          className="min-w-0 flex-1 bg-transparent text-[14px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)]"
        />
        <kbd className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-secondary)]">
          Esc
        </kbd>
      </div>

      <div className="max-h-[210px] space-y-0.5 overflow-y-auto p-2" role="listbox">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-[13px] text-[var(--text-subtle)]">No commands match "{query}"</p>
        ) : (
          filtered.map((item, i) => {
            const active = i === clampedIdx;
            const Icon = item.Icon;
            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={active}
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => runItem(item)}
                className="relative flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] focus-visible:outline-none"
              >
                {active && (
                  <motion.span
                    layoutId={`${layoutId}-active`}
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-[var(--component-accent)]/12 ring-1 ring-[var(--component-accent)]/30"
                  />
                )}
                <span className={`relative z-10 flex items-center gap-2.5 font-medium ${active ? 'text-[var(--component-accent)]' : 'text-[var(--text-primary)]'}`}>
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {item.label}
                </span>
                <span className="relative z-10 flex items-center gap-1.5">
                  {item.kbd && (
                    <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                      {item.kbd}
                    </kbd>
                  )}
                  {active && <CornerDownLeft className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />}
                </span>
              </button>
            );
          })
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--sunken)] px-4 py-2 text-[11px] text-[var(--text-secondary)]">
        <span>{toast ? <strong className="font-semibold text-[var(--component-accent)]">{toast}</strong> : 'Use ↑ ↓ arrows and Enter'}</span>
        <span className="font-mono">{filtered.length} items</span>
      </div>
    </div>
  );
}
