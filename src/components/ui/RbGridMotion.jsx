import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ROWS = [
  ['Miso', 'Biscuit', 'Nori', 'Tuna', 'Pebble'],
  ['Shelf 01', 'Warm Rug', 'Sunbeam', 'Catnip', 'Index'],
  ['Oatmeal', 'Clover', 'Sesame', 'Pepper', 'Maple'],
];

export default function RbGridMotion({ rows = ROWS, className = '' }) {
  const reduced = useReducedMotion();

  return (
    <div className={`relative flex h-[200px] w-full flex-col justify-center gap-2.5 overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--sunken)] p-3 ${className}`}>
      {rows.map((row, rIdx) => {
        const dir = rIdx % 2 === 0 ? 1 : -1;
        return (
          <motion.div
            key={rIdx}
            animate={reduced ? undefined : { x: [dir * -24, dir * 24, dir * -24] }}
            transition={{ duration: 10 + rIdx * 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center justify-center gap-2.5"
          >
            {row.map((label) => (
              <div
                key={label}
                className="flex h-12 min-w-[96px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-[12px] font-semibold text-[var(--text-primary)]"
              >
                {label}
              </div>
            ))}
          </motion.div>
        );
      })}
    </div>
  );
}
