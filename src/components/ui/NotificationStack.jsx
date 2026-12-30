import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const INITIAL = [
  { id: 1, title: 'Window sill warmed', time: 'Just now' },
  { id: 2, title: 'Salmon jar inspected', time: '4m ago' },
  { id: 3, title: 'Wool blanket folded', time: '12m ago' },
];

/**
 * NotificationStack — layered alert deck fanning out on click and dismissing cleanly.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function NotificationStack() {
  const [expanded, setExpanded] = useState(false);
  const [items, setItems] = useState(INITIAL);
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full max-w-[310px]">
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="text-[12px] font-semibold text-[var(--component-accent)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
        >
          {expanded ? 'Collapse stack' : `Expand ${items.length} alerts`}
        </button>
        {items.length < INITIAL.length && (
          <button
            type="button"
            onClick={() => setItems(INITIAL)}
            className="text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Restore
          </button>
        )}
      </div>
      <div className="relative flex flex-col gap-2">
        <AnimatePresence>
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{
                opacity: expanded || idx === 0 ? 1 : 0.72 - idx * 0.16,
                scale: expanded ? 1 : 1 - idx * 0.04,
                y: expanded ? 0 : -idx * 34,
              }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={() => (expanded ? setItems((prev) => prev.filter((x) => x.id !== item.id)) : setExpanded(true))}
              className="relative flex w-full items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left shadow-sm focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              style={{ zIndex: items.length - idx }}
            >
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">{item.title}</span>
              <span className="text-[11px] text-[var(--text-subtle)]">{item.time}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
