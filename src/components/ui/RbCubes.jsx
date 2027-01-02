import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbCubes({ gridSize = 4, className = '' }) {
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(null);
  const cells = Array.from({ length: gridSize * gridSize }, (_, i) => i);

  return (
    <div
      className={`grid gap-2 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}
      style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}
      onMouseLeave={() => setActiveIdx(null)}
    >
      {cells.map((idx) => {
        const r = Math.floor(idx / gridSize);
        const c = idx % gridSize;
        let active = false;
        if (activeIdx !== null) {
          const ar = Math.floor(activeIdx / gridSize);
          const ac = activeIdx % gridSize;
          active = Math.abs(ar - r) + Math.abs(ac - c) <= 1;
        }
        return (
          <motion.button
            key={idx}
            type="button"
            aria-label={`Cube ${idx + 1}`}
            onMouseEnter={() => setActiveIdx(idx)}
            onFocus={() => setActiveIdx(idx)}
            animate={
              reduced
                ? undefined
                : active
                  ? { rotateX: 18, rotateY: -18, scale: 1.06 }
                  : { rotateX: 0, rotateY: 0, scale: 1 }
            }
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className={`aspect-square cursor-pointer rounded-xl border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              idx === activeIdx
                ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent,#007aff)]/15'
                : active
                  ? 'border-[var(--border-strong)] bg-[var(--elevated)]'
                  : 'border-[var(--border)] bg-[var(--sunken)]'
            }`}
          />
        );
      })}
    </div>
  );
}
