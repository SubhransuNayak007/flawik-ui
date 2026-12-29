import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * AnimatedList — live activity feed where new items spring cleanly into the
 * top of the stack while existing rows glide downward.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function AnimatedList({ items = [], className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <ul className={`flex w-full max-w-[360px] flex-col gap-2 ${className}`}>
      <AnimatePresence initial={false}>
        {items.map((item) => (
          <motion.li
            key={item.id}
            layout
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-xs"
          >
            <div className="min-w-0">
              <p className="truncate text-[13.5px] font-semibold text-[var(--text-primary)]">{item.title}</p>
              <p className="truncate text-[12px] text-[var(--text-subtle)]">{item.meta}</p>
            </div>
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">{item.time}</span>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
