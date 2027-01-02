import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_TABS = ['Catalog', 'Specimens', 'Notes', 'Archive'];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataNavTabs — pill navigation tabs with a spring-animated shared-layout active background.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataNavTabs({ tabs = DEFAULT_TABS, onTabChange }) {
  const [selected, setSelected] = useState(tabs[0]);
  const reduceMotion = useReducedMotion();

  const handleSelect = (tab) => {
    setSelected(tab);
    onTabChange?.(tab);
  };

  return (
    <div className="flex min-h-11 flex-wrap items-center justify-center gap-1 rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1">
      {tabs.map((tab) => {
        const isSelected = selected === tab;
        return (
          <button
            key={tab}
            type="button"
            aria-pressed={isSelected}
            onClick={() => handleSelect(tab)}
            className={cn(
              'relative h-9 rounded-full px-4 text-sm font-semibold transition-colors',
              isSelected
                ? 'text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              FOCUS,
            )}
          >
            <span className="relative z-10 block min-w-16">{tab}</span>
            {isSelected && (
              <motion.span
                layoutId="animataNavTabsIndicator"
                transition={reduceMotion ? { duration: 0 } : { type: 'spring', duration: 0.45 }}
                className="absolute inset-0 rounded-full bg-[var(--component-accent-fill)]"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
