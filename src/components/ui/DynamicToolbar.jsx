import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Search, SlidersHorizontal, User } from 'lucide-react';

/**
 * DynamicToolbar — compact floating toolbar that expands into an inline
 * search bar when toggled. Adapted from ibelick/motion-primitives (MIT).
 */
export default function DynamicToolbar({ className = '' }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [value, setValue] = useState('');
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      layout
      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
      className={`inline-flex h-12 items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 px-2 backdrop-blur-xl shadow-[0_14px_32px_-16px_rgba(0,0,0,0.42)] ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {searchOpen ? (
          <motion.div
            key="search"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 px-1"
          >
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Back to toolbar"
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--text-primary)] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <input
              type="text"
              autoFocus
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Search cat shelf…"
              className="w-44 bg-transparent text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] outline-none sm:w-56"
            />
          </motion.div>
        ) : (
          <motion.div
            key="icons"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-1"
          >
            <button
              type="button"
              aria-label="Profile"
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--text-primary)] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <User className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Filters"
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--text-primary)] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <Search className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
