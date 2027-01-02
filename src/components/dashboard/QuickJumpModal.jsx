import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Clock, Layers, Search, X } from 'lucide-react';

const MAX_RESULTS = 24;

export default function QuickJumpModal({
  open,
  onClose,
  categories,
  communityCategories = [],
  recentSlugs = [],
  onSelectComponent,
  onSelectCommunityCategory,
}) {
  const [input, setInput] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setInput('');
      setActiveIndex(0);
    }
  }

  useEffect(() => {
    if (!open) return undefined;
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(raf);
  }, [open]);

  const flatComponents = useMemo(() => {
    const out = [];
    for (const cat of categories) {
      for (const comp of cat.components) {
        out.push({
          type: 'react',
          slug: comp.slug,
          title: comp.title,
          meta: cat.name,
          haystack: `${comp.title} ${cat.name} ${comp.slug}`.toLowerCase(),
        });
      }
    }
    return out;
  }, [categories]);

  const componentBySlug = useMemo(() => {
    const map = new Map();
    for (const item of flatComponents) map.set(item.slug, item);
    return map;
  }, [flatComponents]);

  const results = useMemo(() => {
    const q = input.trim().toLowerCase();
    if (!q) {
      const recents = recentSlugs
        .map((s) => componentBySlug.get(s))
        .filter(Boolean)
        .slice(0, 5)
        .map((it) => ({ ...it, section: 'Recent' }));

      const htmlCats = communityCategories.slice(0, 6).map((c) => ({
        type: 'html-cat',
        id: c.id,
        title: c.label,
        meta: `${c.count.toLocaleString()} HTML & CSS elements`,
        section: 'HTML & CSS sets',
      }));

      const picks = flatComponents
        .filter((it) => !recentSlugs.includes(it.slug))
        .slice(0, 8)
        .map((it) => ({ ...it, section: 'Explore React' }));

      return [...recents, ...htmlCats, ...picks];
    }

    const reactHits = flatComponents
      .filter((it) => it.haystack.includes(q))
      .slice(0, MAX_RESULTS - 4);

    const htmlHits = communityCategories
      .filter((c) => `${c.label} html css`.toLowerCase().includes(q))
      .slice(0, 4)
      .map((c) => ({
        type: 'html-cat',
        id: c.id,
        title: c.label,
        meta: `${c.count.toLocaleString()} HTML & CSS elements`,
      }));

    return [...reactHits, ...htmlHits];
  }, [input, flatComponents, communityCategories, recentSlugs, componentBySlug]);

  const safeActive = Math.min(activeIndex, Math.max(0, results.length - 1));

  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector(`[data-idx="${safeActive}"]`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [safeActive, open]);

  const handleChoose = (item) => {
    if (!item) return;
    onClose();
    if (item.type === 'html-cat') {
      onSelectCommunityCategory?.(item.id);
    } else {
      onSelectComponent?.(item.slug);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[safeActive]) {
      e.preventDefault();
      handleChoose(results[safeActive]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick jump to component"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="flex w-full max-w-[560px] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to any React component or HTML & CSS set…"
                aria-label="Quick search components"
                className="w-full min-w-0 bg-transparent text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick jump"
                className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-md text-[var(--text-subtle)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results */}
            <div
              ref={listRef}
              className="no-scrollbar max-h-[52vh] overflow-y-auto p-2"
              role="listbox"
            >
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center text-[13.5px] text-[var(--text-secondary)]">
                  No components match “{input.trim()}”.
                </div>
              ) : (
                results.map((item, idx) => {
                  const selected = idx === safeActive;
                  const showSection = item.section && (idx === 0 || results[idx - 1]?.section !== item.section);
                  return (
                    <React.Fragment key={item.type === 'html-cat' ? `h-${item.id}` : `r-${item.slug}`}>
                      {showSection && (
                        <div className="px-3 pb-1 pt-2.5 text-[11.5px] font-semibold text-[var(--text-subtle)] first:pt-1">
                          {item.section}
                        </div>
                      )}
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        data-idx={idx}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => handleChoose(item)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          selected
                            ? 'bg-[var(--sunken)] text-[var(--text-primary)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--elevated)]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          {item.section === 'Recent' ? (
                            <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
                          ) : item.type === 'html-cat' ? (
                            <Layers className="h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
                          ) : (
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                selected ? 'bg-[var(--component-accent,#007aff)]' : 'bg-[var(--border-strong)]'
                              }`}
                            />
                          )}
                          <span className="truncate text-[13.5px] font-semibold text-[var(--text-primary)]">
                            {item.title}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="text-[12px] text-[var(--text-subtle)]">{item.meta}</span>
                          {selected && (
                            <ArrowRight
                              className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            {/* Footer key hints */}
            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--elevated)] px-4 py-2 text-[11.5px] text-[var(--text-subtle)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10.5px]">↑↓</kbd>
                  <span>Navigate</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10.5px]">↵</kbd>
                  <span>Open</span>
                </span>
              </div>
              <span className="inline-flex items-center gap-1">
                <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10.5px]">esc</kbd>
                <span>Close</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
