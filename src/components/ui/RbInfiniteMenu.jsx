import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const NODES = [
  { id: 'miso', label: 'Miso', desc: 'Tabby Archivist' },
  { id: 'biscuit', label: 'Biscuit', desc: 'Sunbeam Scout' },
  { id: 'nori', label: 'Nori', desc: 'Box Engineer' },
  { id: 'tuna', label: 'Tuna', desc: 'Night Guard' },
  { id: 'pebble', label: 'Pebble', desc: 'Purr Engine' },
];

export default function RbInfiniteMenu({ items = NODES, className = '' }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  const step = (dir) => {
    setIndex((i) => (i + dir + items.length) % items.length);
  };

  return (
    <div className={`flex w-full max-w-[440px] flex-col items-center gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}>
      <div className="relative flex h-[132px] w-full items-center justify-center overflow-hidden">
        {items.map((item, i) => {
          let offset = i - index;
          if (offset > items.length / 2) offset -= items.length;
          if (offset < -items.length / 2) offset += items.length;
          const visible = Math.abs(offset) <= 1;
          const isCenter = offset === 0;

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setIndex(i)}
              animate={
                reduced
                  ? { opacity: isCenter ? 1 : 0.45, x: offset * 120 }
                  : {
                      x: offset * 125,
                      scale: isCenter ? 1 : 0.82,
                      opacity: visible ? (isCenter ? 1 : 0.5) : 0,
                    }
              }
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className={`absolute flex h-[108px] w-[132px] cursor-pointer flex-col items-center justify-center rounded-2xl border p-3 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                isCenter
                  ? 'z-10 border-[var(--component-accent,#007aff)] bg-[var(--elevated)]'
                  : 'border-[var(--border)] bg-[var(--sunken)]'
              }`}
            >
              <span className="text-[15px] font-semibold text-[var(--text-primary)]">{item.label}</span>
              <span className="mt-1 text-[11px] text-[var(--text-secondary)]">{item.desc}</span>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => step(-1)}
          className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Prev
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Next
        </button>
      </div>
    </div>
  );
}
