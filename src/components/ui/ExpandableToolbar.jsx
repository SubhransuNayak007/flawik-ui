import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search, Bell, SlidersHorizontal, X } from 'lucide-react';

const PANELS = {
  search: { label: 'Search', placeholder: 'Find a component or cat note...' },
  alerts: { label: 'Alerts', body: 'No new alerts — salmon bowl checked at 14:00.' },
  filters: { label: 'Filters', body: 'Showing interactive UI widgets with reduced motion support.' },
};

/**
 * ExpandableToolbar — compact icon bar that expands cleanly into contextual drawer panels.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function ExpandableToolbar({ className = '' }) {
  const [active, setActive] = useState(null);
  const reduceMotion = useReducedMotion();

  const toggle = (key) => setActive((cur) => (cur === key ? null : key));

  return (
    <div className={`w-full max-w-[330px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm ${className}`}>
      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            key={active}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            className="border-b border-[var(--border)] p-3.5"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[var(--text-primary)]">{PANELS[active].label}</span>
              <button
                type="button"
                aria-label="Close panel"
                onClick={() => setActive(null)}
                className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            {active === 'search' ? (
              <input
                type="text"
                autoFocus
                placeholder={PANELS.search.placeholder}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-1.5 text-[13px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)] focus:border-[var(--component-accent)]"
              />
            ) : (
              <p className="text-[13px] text-[var(--text-secondary)]">{PANELS[active].body}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex items-center justify-between gap-1 p-2">
        {[
          { key: 'search', icon: Search, label: 'Search' },
          { key: 'alerts', icon: Bell, label: 'Alerts' },
          { key: 'filters', icon: SlidersHorizontal, label: 'Filters' },
        ].map(({ key, icon: Icon, label }) => {
          const isOpen = active === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={isOpen}
              onClick={() => toggle(key)}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] ${
                isOpen
                  ? 'bg-[var(--component-accent-fill)] text-white'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
