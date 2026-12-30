import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const TABS = [
  {
    id: 'layout',
    label: 'Layout',
    title: 'Neutral rhythm and crisp frames',
    body: 'Every surface reads the same pure grey ramp from opposite ends in light and dark themes, keeping hierarchy anchored in space and weight.',
    meta: 'Token ramp: neutral-0 to neutral-1000',
  },
  {
    id: 'motion',
    label: 'Motion',
    title: 'Direction-aware spring transitions',
    body: 'Moving forward slides content in from the right; stepping back reverses the vector so spatial orientation stays effortless.',
    meta: 'Curve: spring stiffness 340, damping 30',
  },
  {
    id: 'accent',
    label: 'Accent',
    title: 'One blue reserved for intent',
    body: 'Only the active tab pill, focus outline, or primary button receives blue ink so competing highlights never dilute clarity.',
    meta: 'Hex: #007AFF light, #4DA3FF dark',
  },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultDirectionTabs — direction-aware animated tabs tracking previous index
 * to slide panels left or right with a shared layoutId pill indicator.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultDirectionTabs({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [tuple, setTuple] = useState([0, 0]);
  const [index, dir] = tuple;

  const select = (next) => {
    if (next === index) return;
    setTuple([next, next > index ? 1 : -1]);
  };

  const tab = TABS[index];

  return (
    <div className={`w-full max-w-[420px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="relative flex rounded-2xl bg-[var(--sunken)] p-1" role="tablist" aria-label="Design system principles">
        {TABS.map((t, i) => {
          const active = i === index;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => select(i)}
              className={`relative z-10 flex-1 rounded-xl px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              } ${FOCUS}`}
            >
              {active && (
                <motion.span
                  layoutId="cultDirTabPill"
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-[var(--surface)] shadow-xs"
                />
              )}
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="relative mt-4 min-h-[126px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-4">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div
            key={tab.id}
            custom={dir}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: dir * 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: dir * -48 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
          >
            <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">{tab.title}</h3>
            <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">{tab.body}</p>
            <p className="mt-3 font-mono text-[10px] font-semibold text-[var(--component-accent)]">{tab.meta}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
