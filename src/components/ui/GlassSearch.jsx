import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search, X } from 'lucide-react';

/**
 * GlassSearch — frosted glass search pill with animated clear button and
 * instant filtered results dropdown.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassSearch({ items = [], placeholder = 'Search cats…', className = '' }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 4);
    return items.filter((it) => it.toLowerCase().includes(q)).slice(0, 5);
  }, [items, query]);

  return (
    <div className={`relative w-full max-w-[340px] ${className}`}>
      <div className="flex h-12 items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/75 px-4 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_28px_-16px_rgba(0,0,0,0.4)]">
        <Search className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
        <input
          type="text"
          value={query}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={placeholder}
          className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full bg-[var(--elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="mt-2 flex flex-col gap-1 rounded-[20px] border border-[var(--border-strong)] bg-[var(--surface)]/90 p-1.5 backdrop-blur-xl shadow-[0_18px_38px_-18px_rgba(0,0,0,0.45)]"
          >
            {matches.length ? (
              matches.map((m) => (
                <li key={m}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setQuery(m);
                      setOpen(false);
                    }}
                    className="flex w-full cursor-pointer items-center rounded-xl px-3 py-2 text-left text-[13.5px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
                  >
                    {m}
                  </button>
                </li>
              ))
            ) : (
              <li className="px-3 py-2 text-[13px] text-[var(--text-subtle)]">No matches</li>
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
