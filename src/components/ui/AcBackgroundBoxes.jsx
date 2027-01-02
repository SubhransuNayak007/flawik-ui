import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ROWS = 10;
const COLS = 14;

/**
 * AcBackgroundBoxes — Isometric skewed tile matrix where hovered tiles
 * flash smoothly into the single blue accent / grey ramp and fade out.
 */
export default function AcBackgroundBoxes({
  children,
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const [activeKey, setActiveKey] = useState(null);

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-75"
      >
        <div
          className="grid gap-0"
          style={{
            gridTemplateColumns: `repeat(${COLS}, 28px)`,
            transform: 'skewX(-48deg) skewY(14deg) scale(1.25)',
          }}
        >
          {Array.from({ length: ROWS * COLS }).map((_, idx) => {
            const isBlue = idx % 3 === 0;
            const isActive = activeKey === idx;
            return (
              <motion.div
                key={idx}
                onMouseEnter={() => setActiveKey(idx)}
                onMouseLeave={() => setActiveKey((k) => (k === idx ? null : k))}
                animate={{
                  backgroundColor: isActive
                    ? isBlue
                      ? 'var(--component-accent,#007aff)'
                      : 'var(--border-strong)'
                    : 'transparent',
                }}
                transition={
                  reduceMotion
                    ? { duration: 0.01 }
                    : { duration: isActive ? 0.08 : 0.7, ease: 'easeOut' }
                }
                className="h-7 w-7 border border-[var(--border)]"
              />
            );
          })}
        </div>
      </div>

      <div className="pointer-events-none relative z-10 text-center">
        {children}
      </div>
    </div>
  );
}
