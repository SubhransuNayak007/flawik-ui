import React, { useState } from 'react';
import { ArrowDown, ArrowUp, GripVertical } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * SortableList — interactive priority list with smooth layout reordering via
 * accessible up/down buttons. Adapted from nolly-studio/cult-ui (MIT).
 */
export default function SortableList({ initialItems = [], className = '' }) {
  const [items, setItems] = useState(initialItems);
  const reduceMotion = useReducedMotion();

  const move = (idx, dir) => {
    const next = idx + dir;
    if (next < 0 || next >= items.length) return;
    setItems((prev) => {
      const copy = [...prev];
      [copy[idx], copy[next]] = [copy[next], copy[idx]];
      return copy;
    });
  };

  return (
    <ul className={`flex w-full max-w-[380px] flex-col gap-2 ${className}`}>
      {items.map((item, idx) => (
        <motion.li
          key={item.id}
          layout
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
          className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 shadow-xs"
        >
          <GripVertical className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-[var(--text-primary)]">
            {item.label}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={idx === 0}
              aria-label={`Move ${item.label} up`}
              onClick={() => move(idx, -1)}
              className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)] disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              disabled={idx === items.length - 1}
              aria-label={`Move ${item.label} down`}
              onClick={() => move(idx, 1)}
              className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)] disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
