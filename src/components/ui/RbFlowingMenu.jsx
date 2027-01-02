import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ROWS = [
  { id: 'miso', label: 'Miso', marquee: 'Tabby Archivist * Shelf 01 * ' },
  { id: 'biscuit', label: 'Biscuit', marquee: 'Sunbeam Scout * Window 02 * ' },
  { id: 'nori', label: 'Nori', marquee: 'Box Engineer * Corner 03 * ' },
];

export default function RbFlowingMenu({ rows = ROWS, className = '' }) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(null);

  return (
    <div className={`w-full max-w-[460px] divide-y divide-[var(--border)] overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      {rows.map((row) => {
        const active = hovered === row.id;
        return (
          <button
            key={row.id}
            type="button"
            onMouseEnter={() => setHovered(row.id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(row.id)}
            onBlur={() => setHovered(null)}
            className="relative flex h-16 w-full cursor-pointer items-center justify-center overflow-hidden px-6 text-center focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <span
              className={`text-[18px] font-semibold transition-opacity duration-150 ${
                active ? 'opacity-0' : 'text-[var(--text-primary)] opacity-100'
              }`}
            >
              {row.label}
            </span>

            {active && (
              <div className="absolute inset-0 flex items-center overflow-hidden bg-[var(--component-accent-fill,#0071eb)] text-white">
                <motion.div
                  animate={reduced ? undefined : { x: ['0%', '-50%'] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  className="flex w-max items-center whitespace-nowrap text-[16px] font-semibold"
                >
                  <span>{row.marquee.repeat(4)}</span>
                </motion.div>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
