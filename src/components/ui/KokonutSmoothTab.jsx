import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Cat, Sparkles } from 'lucide-react';

const DEFAULT_TABS = [
  {
    id: 'breeds',
    title: 'Breeds',
    icon: Cat,
    content: 'Tabby, Siamese, and Maine Coon field notes indexed by coat pattern and temperament.',
  },
  {
    id: 'rooms',
    title: 'Quiet Rooms',
    icon: BookOpen,
    content: 'Sunny window benches on Floor 2 with acoustic felt panels and warm reading lamps.',
  },
  {
    id: 'care',
    title: 'Care Notes',
    icon: Sparkles,
    content: 'Daily brushing schedules, fresh water bowl refills, and quiet afternoon nap hours.',
  },
];

/**
 * KokonutSmoothTab — spring-animated tab bar with sliding pill indicator and crossfading panels.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutSmoothTab({
  items = DEFAULT_TABS,
  defaultTabId,
  value,
  onValueChange,
  className = '',
}) {
  const [internal, setInternal] = useState(defaultTabId || items[0]?.id);
  const activeId = value ?? internal;
  const uid = useId();
  const reduceMotion = useReducedMotion();

  const select = (id) => {
    if (value === undefined) setInternal(id);
    onValueChange?.(id);
  };

  const activeItem = items.find((t) => t.id === activeId) || items[0];

  return (
    <div className={`w-full max-w-[380px] ${className}`}>
      <div
        role="tablist"
        aria-label="Library sections"
        className="relative grid grid-cols-3 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1"
      >
        {items.map((tab) => {
          const isActive = tab.id === activeId;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => select(tab.id)}
              className={`relative z-10 flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 text-[12px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                isActive ? 'text-[var(--accent-contrast)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={`smooth-tab-pill-${uid}`}
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-[var(--accent)] shadow-sm"
                />
              )}
              {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
              <span className="truncate">{tab.title}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-2.5 min-h-[82px] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeItem?.id}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="text-[13px] leading-relaxed text-[var(--text-secondary)]"
          >
            {activeItem?.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
