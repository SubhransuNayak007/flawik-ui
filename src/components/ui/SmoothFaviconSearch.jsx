import React, { useEffect, useId, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const DEFAULT_SKELETON_ROWS = 4;
const STAGGER_DELAY_S = 0.03;
const SPRING_DEFAULT = { bounce: 0.1, duration: 0.25, type: 'spring' };
const SKELETON_ROW_IDS = Array.from({ length: DEFAULT_SKELETON_ROWS }, (_, index) => `skeleton-${index}`);
const cn = (...args) => args.filter(Boolean).join(' ');

function highlightMatch(text, query) {
  if (!query) return text;
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-sm bg-[var(--component-accent,#007aff)]/20 text-[var(--text-primary)]">
        {text.slice(index, index + query.length)}
      </mark>
      {text.slice(index + query.length)}
    </>
  );
}

function FaviconTile({ result }) {
  const [hasError, setHasError] = useState(false);
  if (hasError || !result.favicon) {
    return (
      <span
        aria-hidden="true"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[var(--sunken)] text-[10px] font-semibold uppercase text-[var(--text-secondary)]"
      >
        {result.title.charAt(0)}
      </span>
    );
  }
  return (
    <img
      alt=""
      aria-hidden="true"
      className="h-6 w-6 shrink-0 rounded object-cover"
      loading="lazy"
      onError={() => setHasError(true)}
      src={result.favicon}
    />
  );
}

/**
 * SmoothFaviconSearch — accessible combobox search input with monogram/favicon
 * result tiles, keyboard navigation, and animated highlight bar.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFaviconSearch({
  'aria-label': ariaLabel = 'Search catalog',
  results = [],
  value: valueProp,
  onValueChange,
  onSelect,
  loading = false,
  emptyMessage = 'No results found',
  groupLabel = 'Search results',
  showShortcut = false,
  hotkey = 'k',
  maxResults,
  className = '',
}) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const uid = useId();
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const isControlled = valueProp !== undefined;
  const [internalValue, setInternalValue] = useState('');
  const value = isControlled ? valueProp : internalValue;
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const displayedResults = typeof maxResults === 'number' ? results.slice(0, maxResults) : results;
  const listboxId = `${uid}-listbox`;
  const activeId =
    activeIndex >= 0 && displayedResults[activeIndex] ? `${uid}-option-${activeIndex}` : undefined;

  useEffect(() => {
    setActiveIndex(-1);
  }, [value, loading]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!showShortcut) return undefined;
    const handleHotkey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === hotkey.toLowerCase()) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleHotkey);
    return () => document.removeEventListener('keydown', handleHotkey);
  }, [showShortcut, hotkey]);

  const handleChange = (next) => {
    if (!isControlled) setInternalValue(next);
    onValueChange?.(next);
  };

  const handleSelect = (result) => {
    onSelect?.(result);
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }
    if (displayedResults.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % displayedResults.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + displayedResults.length) % displayedResults.length);
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      const result = displayedResults[activeIndex];
      if (result) handleSelect(result);
    }
  };

  const showPanel = isOpen && (loading || displayedResults.length > 0 || value.length > 0);

  return (
    <div className={cn('relative w-full max-w-[360px]', className)} ref={containerRef}>
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]"
        />
        <input
          aria-activedescendant={activeId}
          aria-autocomplete="list"
          aria-controls={listboxId}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label={ariaLabel}
          className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pr-16 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          onChange={(event) => handleChange(event.target.value)}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search…"
          ref={inputRef}
          role="combobox"
          type="text"
          value={value}
        />
        {showShortcut && value.length === 0 ? (
          <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-subtle)]">
            {`⌘${hotkey.toUpperCase()}`}
          </kbd>
        ) : null}
      </div>

      <p aria-live="polite" className="sr-only" role="status">
        {loading ? 'Loading results…' : ''}
      </p>

      <AnimatePresence>
        {showPanel ? (
          <motion.div
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)] shadow-lg"
            exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -4 }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
          >
            <div aria-busy={loading} aria-label={groupLabel} className="max-h-72 overflow-y-auto py-1.5" id={listboxId} role="listbox">
              {loading ? (
                SKELETON_ROW_IDS.map((rowId) => (
                  <div aria-hidden="true" className="flex items-center gap-3 px-3.5 py-2" key={rowId}>
                    <span className={cn('h-6 w-6 shrink-0 rounded bg-[var(--sunken)]', !shouldReduceMotion && 'animate-pulse')} />
                    <span className="flex-1 space-y-1.5">
                      <span className={cn('block h-3 w-2/3 rounded bg-[var(--sunken)]', !shouldReduceMotion && 'animate-pulse')} />
                      <span className={cn('block h-2.5 w-1/3 rounded bg-[var(--sunken)]', !shouldReduceMotion && 'animate-pulse')} />
                    </span>
                  </div>
                ))
              ) : displayedResults.length > 0 ? (
                <AnimatePresence mode="popLayout">
                  {displayedResults.map((result, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <motion.div
                        key={result.id}
                        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                        aria-selected={isActive}
                        exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
                        id={`${uid}-option-${index}`}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                        role="option"
                        transition={shouldReduceMotion ? { duration: 0 } : { ...SPRING_DEFAULT, delay: index * STAGGER_DELAY_S }}
                      >
                        <button
                          className={cn(
                            'relative flex min-h-[44px] w-full cursor-pointer items-center gap-3 px-3.5 text-left text-sm focus-visible:outline-none',
                            shouldReduceMotion && isActive && 'bg-[var(--sunken)]',
                          )}
                          onClick={() => handleSelect(result)}
                          onMouseEnter={() => setActiveIndex(index)}
                          type="button"
                        >
                          {isActive && !shouldReduceMotion ? (
                            <motion.span
                              className="absolute inset-x-1.5 inset-y-0.5 rounded-lg bg-[var(--sunken)]"
                              layoutId={`${uid}-highlight`}
                              transition={SPRING_DEFAULT}
                            />
                          ) : null}
                          <span className="relative z-10">
                            <FaviconTile result={result} />
                          </span>
                          <span className="relative z-10 min-w-0 flex-1">
                            <span className="block truncate font-semibold">{highlightMatch(result.title, value)}</span>
                            {result.description ? (
                              <span className="block truncate text-xs text-[var(--text-secondary)]">
                                {highlightMatch(result.description, value)}
                              </span>
                            ) : null}
                          </span>
                        </button>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              ) : (
                <div className="px-4 py-6 text-center text-sm text-[var(--text-secondary)]">{emptyMessage}</div>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
