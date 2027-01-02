import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbPixelTransition({
  firstContent,
  secondContent,
  gridSize = 8,
  className = '',
}) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);

  const cells = useMemo(() => {
    const total = gridSize * gridSize;
    return Array.from({ length: total }, (_, idx) => {
      const r = Math.floor(idx / gridSize);
      const c = idx % gridSize;
      const hash = ((r * 37 + c * 17) % 19) / 19;
      return { id: idx, delay: hash * 0.25 };
    });
  }, [gridSize]);

  return (
    <button
      type="button"
      onClick={() => setActive((a) => !a)}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className={`relative block h-[210px] w-full cursor-pointer overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
    >
      <div className="absolute inset-0 flex items-center justify-center p-6">
        {active ? secondContent : firstContent}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
        }}
      >
        {cells.map((cell) => (
          <motion.div
            key={cell.id}
            animate={
              reduced
                ? { opacity: 0 }
                : active
                  ? { opacity: [0, 1, 0], scale: [0.8, 1.05, 0.8] }
                  : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.36, delay: cell.delay }}
            className="bg-[var(--component-accent,#007aff)]"
          />
        ))}
      </div>
    </button>
  );
}
