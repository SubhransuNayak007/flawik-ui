import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function Badge({ children, accent = false }) {
  return (
    <div
      className={cn(
        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold',
        accent
          ? 'bg-[var(--component-accent-fill)] text-[var(--text-inverse)]'
          : 'bg-[var(--sunken)] text-[var(--text-primary)] border border-[var(--border)]',
      )}
    >
      {children}
    </div>
  );
}

const DEFAULT_ITEMS = [
  { id: 'item-1', letter: 'F', accent: true, name: 'Feline Atlas', type: 'Shelf A1', amount: 14.0 },
  { id: 'item-2', letter: 'M', accent: false, name: 'Miso Notes', type: 'Field Log', amount: 9.5 },
  { id: 'item-3', letter: 'S', accent: true, name: 'Soba Essays', type: 'Reading Room', amount: 22.0 },
  { id: 'item-4', letter: 'N', accent: false, name: 'Nori Index', type: 'Catalog', amount: 18.0 },
];

/**
 * AnimataTransitionList — auto-cycling vertical feed where top entries smoothly exit and rotate.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataTransitionList({ itemList = DEFAULT_ITEMS, className }) {
  const [list, setList] = useState(itemList);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || list.length <= 1) return undefined;
    const timer = setTimeout(() => {
      setList((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
    }, 2400);
    return () => clearTimeout(timer);
  }, [list, prefersReduced]);

  return (
    <div
      className={cn(
        'h-48 w-80 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--text-primary)] shadow-sm',
        className,
      )}
    >
      <AnimatePresence initial={false}>
        {list.slice(0, 3).map((item) => (
          <motion.div
            key={item.id}
            layout={!prefersReduced}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.94 }}
            transition={{ duration: 0.35 }}
            className="mb-1 flex h-14 items-center gap-3 rounded-lg px-3 transition-colors hover:bg-[var(--sunken)]"
          >
            <Badge accent={item.accent}>{item.letter}</Badge>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold leading-tight">{item.name}</p>
              <p className="truncate text-xs leading-tight text-[var(--text-secondary)]">
                {item.type}
              </p>
            </div>
            <p className="shrink-0 text-sm font-semibold tabular-nums">
              {item.amount.toFixed(1)} pts
            </p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
