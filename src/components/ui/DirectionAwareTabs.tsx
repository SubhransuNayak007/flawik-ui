import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export interface DirectionTab {
  id: string;
  label: string;
  heading: string;
  body: string;
  meta: string;
}

export interface DirectionAwareTabsProps {
  tabs?: DirectionTab[];
  className?: string;
}

const DEFAULT_TABS: DirectionTab[] = [
  {
    id: 'overview',
    label: 'Overview',
    heading: 'Built on pure tokens',
    body: 'Every surface, hairline, and label pulls from the same neutral ramp so light and dark mode invert without surprises.',
    meta: 'Monochrome core',
  },
  {
    id: 'motion',
    label: 'Motion',
    heading: 'Directional transitions',
    body: 'Switching to a higher tab index enters from the right; stepping back enters from the left so spatial memory holds.',
    meta: 'Spring physics',
  },
  {
    id: 'cats',
    label: 'Cats',
    heading: 'Approved by tabby QA',
    body: 'Demo copy stays grounded in the library and curious house cats instead of generic enterprise placeholders.',
    meta: 'Zero filler',
  },
];

export default function DirectionAwareTabs({
  tabs = DEFAULT_TABS,
  className = '',
}: DirectionAwareTabsProps) {
  const layoutId = useId();
  const [[activeIdx, direction], setTuple] = useState<[number, number]>([0, 1]);

  const select = (nextIdx: number) => {
    if (nextIdx === activeIdx) return;
    setTuple([nextIdx, nextIdx > activeIdx ? 1 : -1]);
  };

  const tab = tabs[activeIdx];

  return (
    <div className={`w-full max-w-lg ${className}`}>
      <div
        role="tablist"
        aria-label="Component details"
        className="inline-flex w-full rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1"
      >
        {tabs.map((item, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => select(idx)}
              className="relative flex-1 rounded-full px-4 py-1.5 text-[13px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}
            >
              {active && (
                <motion.span
                  layoutId={`dir-tab-${layoutId}`}
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[var(--surface)] shadow-sm"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="relative mt-3 min-h-[124px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={tab.id}
            role="tabpanel"
            custom={direction}
            initial={{ opacity: 0, x: direction * 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -28 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[12px] font-semibold text-[var(--component-accent,#007aff)]">
              {tab.meta}
            </p>
            <h4 className="mt-1 text-[17px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {tab.heading}
            </h4>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              {tab.body}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
