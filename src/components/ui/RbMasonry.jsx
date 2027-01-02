import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_CARDS = [
  { id: 1, title: 'Miso', note: 'Sleeps on warm monitors', h: 110 },
  { id: 2, title: 'Biscuit', note: 'Counts every dry kibble twice before eating', h: 146 },
  { id: 3, title: 'Nori', note: 'Sunbeam tracker', h: 96 },
  { id: 4, title: 'Tuna', note: 'Guards the lower bookshelf from dust motes', h: 136 },
  { id: 5, title: 'Pebble', note: 'Quiet purr loop', h: 104 },
  { id: 6, title: 'Oatmeal', note: 'Window sill lookout', h: 124 },
];

export default function RbMasonry({ items = DEFAULT_CARDS, className = '' }) {
  const reduced = useReducedMotion();

  return (
    <div className={`columns-2 gap-3 sm:columns-3 ${className}`}>
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: reduced ? 0 : i * 0.05 }}
          style={{ minHeight: item.h }}
          className="mb-3 flex break-inside-avoid flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
        >
          <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
            0{item.id}
          </span>
          <div>
            <p className="text-[14px] font-semibold text-[var(--text-primary)]">{item.title}</p>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{item.note}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
