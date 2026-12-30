import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimatedGridPattern — architectural grid where selected cells pulse gently in neutral/blue ink.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function AnimatedGridPattern({ cols = 10, rows = 6, className = '' }) {
  const reduceMotion = useReducedMotion();
  const cells = useMemo(
    () => [
      { c: 1, r: 1, d: 0 },
      { c: 3, r: 4, d: 0.6 },
      { c: 5, r: 2, d: 1.2 },
      { c: 7, r: 0, d: 0.3 },
      { c: 8, r: 4, d: 1.7 },
      { c: 2, r: 3, d: 2.1 },
      { c: 6, r: 5, d: 0.9 },
      { c: 4, r: 1, d: 1.5 },
    ],
    []
  );

  return (
    <svg aria-hidden="true" viewBox={`0 0 ${cols * 40} ${rows * 40}`} preserveAspectRatio="xMidYMid slice" className={`pointer-events-none h-full w-full ${className}`}>
      {Array.from({ length: cols + 1 }).map((_, i) => (
        <line key={`v-${i}`} x1={i * 40} y1={0} x2={i * 40} y2={rows * 40} stroke="var(--border)" strokeWidth="1" />
      ))}
      {Array.from({ length: rows + 1 }).map((_, j) => (
        <line key={`h-${j}`} x1={0} y1={j * 40} x2={cols * 40} y2={j * 40} stroke="var(--border)" strokeWidth="1" />
      ))}
      {cells.map((cell, idx) => (
        <motion.rect
          key={idx}
          x={cell.c * 40 + 1}
          y={cell.r * 40 + 1}
          width={38}
          height={38}
          fill={idx % 3 === 0 ? 'var(--component-accent)' : 'var(--text-primary)'}
          initial={{ opacity: 0.06 }}
          animate={reduceMotion ? { opacity: 0.14 } : { opacity: [0.03, 0.24, 0.03] }}
          transition={{ repeat: Infinity, duration: 3.4, delay: cell.d, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  );
}
