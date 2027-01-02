import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, BookOpen, Cat, Check, Database, Globe } from 'lucide-react';

const DEFAULT_PLATFORMS = [
  { id: 'openlibrary', name: 'OpenLibrary', connected: 1, hint: 'Enter your shelf handle or reader ID.', icon: BookOpen },
  { id: 'catarchive', name: 'CatArchive', connected: 2, hint: 'Paste the feline registry slug.', icon: Cat },
  { id: 'foliodb', name: 'FolioDB', connected: 0, hint: 'Connect a read-only catalog key.', icon: Database },
  { id: 'zineindex', name: 'ZineIndex', connected: 0, hint: 'Link a local reading room feed.', icon: Globe },
];

/**
 * KokonutPlatformPicker — two-step catalog source picker with connected counts and handle entry.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutPlatformPicker({
  title = 'Add a catalog source',
  description = 'Pick a repository to link with the reading room.',
  platforms: given = DEFAULT_PLATFORMS,
  onConnect,
  className = '',
}) {
  const [list, setList] = useState(given);
  const [selected, setSelected] = useState(null);
  const [handle, setHandle] = useState('');
  const reduceMotion = useReducedMotion();

  const submit = (e) => {
    e.preventDefault();
    if (!selected || !handle.trim()) return;
    setList((prev) =>
      prev.map((p) => (p.id === selected.id ? { ...p, connected: (p.connected || 0) + 1 } : p))
    );
    onConnect?.(selected, handle.trim());
    setHandle('');
    setSelected(null);
  };

  return (
    <div className={`w-full max-w-[360px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        {!selected ? (
          <motion.div
            key="grid"
            initial={reduceMotion ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -8 }}
            transition={{ duration: 0.16 }}
          >
            <div className="text-[14px] font-semibold text-[var(--text-primary)]">{title}</div>
            <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">{description}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {list.map((p) => {
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelected(p)}
                    className="flex cursor-pointer flex-col items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3 text-left transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                  >
                    <div className="flex w-full items-center justify-between">
                      {Icon ? <Icon className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" /> : null}
                      {p.connected > 0 && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--component-accent,#007aff)]/12 px-1.5 py-0.5 text-[10px] font-semibold text-[var(--component-accent,#007aff)] tabular-nums">
                          <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          {p.connected}
                        </span>
                      )}
                    </div>
                    <span className="text-[12px] font-semibold text-[var(--text-primary)]">{p.name}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="connect"
            onSubmit={submit}
            initial={reduceMotion ? false : { opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: 8 }}
            transition={{ duration: 0.16 }}
            className="space-y-3"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back
            </button>
            <div>
              <div className="text-[14px] font-semibold text-[var(--text-primary)]">Connect {selected.name}</div>
              <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">{selected.hint}</p>
            </div>
            <input
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@sunlit-shelf"
              aria-label={`${selected.name} handle`}
              className="h-9 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            />
            <button
              type="submit"
              disabled={!handle.trim()}
              className="h-9 w-full cursor-pointer rounded-lg bg-[var(--component-accent-fill,#0071eb)] text-[13px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-45"
            >
              Link source
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
