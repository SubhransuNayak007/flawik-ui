import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, User } from 'lucide-react';

/**
 * MotionToolbarDynamic — morphing compact action pill that expands into
 * a live search input and springs smoothly back.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function MotionToolbarDynamic({ className = '' }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const toggle = (next) => {
    setOpen(next);
    if (next) requestAnimationFrame(() => inputRef.current?.focus());
    else setQuery('');
  };

  return (
    <motion.div
      layout
      transition={{ type: 'spring', bounce: 0.14, duration: 0.36 }}
      className={`inline-flex h-12 items-center gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-2 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.3)] ${className}`}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {!open ? (
          <motion.div
            key="actions"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-1"
          >
            <button
              type="button"
              aria-label="Profile"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => toggle(true)}
              aria-label="Search library"
              className="flex h-8 cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--sunken)] px-3 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              Search
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="search"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => toggle(false)}
              aria-label="Back to actions"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cats or widgets..."
              aria-label="Search query"
              className="h-8 w-48 rounded-xl bg-[var(--sunken)] px-3 text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
