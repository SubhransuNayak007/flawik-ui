import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Search, Sparkles, Terminal } from 'lucide-react';

const ACTIONS = [
  { id: 'docs', label: 'Open reading docs', tag: 'Docs', Icon: BookOpen },
  { id: 'glass', label: 'Inspect WebGL2 lens', tag: 'Glass', Icon: Sparkles },
  { id: 'cli', label: 'Copy CLI install', tag: 'CLI', Icon: Terminal },
  { id: 'bench', label: 'Reserve window bench', tag: 'Cat', Icon: BookOpen },
];

/**
 * KokonutActionSearchBar — live-filtered quick-action search bar with
 * active selection highlight and instant execution feedback.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutActionSearchBar({ className = '' }) {
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState('');

  const filtered = useMemo(
    () => ACTIONS.filter((a) => `${a.label} ${a.tag}`.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  );

  return (
    <div className={`w-full max-w-[340px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_14px_34px_-22px_rgba(0,0,0,0.3)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
        <Search className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPicked(''); }}
          placeholder="Run a quick action..."
          aria-label="Action search"
          className="w-full bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none"
        />
      </div>
      <div className="max-h-48 overflow-y-auto p-1.5">
        <AnimatePresence initial={false}>
          {filtered.length ? filtered.map(({ id, label, tag, Icon }) => (
            <motion.button
              key={id}
              type="button"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              onClick={() => setPicked(label)}
              className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[var(--text-primary)]">
                <Icon className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
                {label}
              </span>
              <span className="rounded-full bg-[var(--sunken)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--text-secondary)]">
                {tag}
              </span>
            </motion.button>
          )) : (
            <p className="py-4 text-center text-[12px] text-[var(--text-subtle)]">No matching actions</p>
          )}
        </AnimatePresence>
      </div>
      {picked && (
        <div className="border-t border-[var(--border)] bg-[var(--sunken)] px-3.5 py-2 text-[11.5px] font-semibold text-[var(--component-accent,#007aff)]">
          Triggered: {picked}
        </div>
      )}
    </div>
  );
}
