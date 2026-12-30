import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const STARS = [
  { x: '-6%', y: '10%', s: 12, d: 0 },
  { x: '96%', y: '8%', s: 10, d: 0.45 },
  { x: '24%', y: '88%', s: 11, d: 0.9 },
  { x: '78%', y: '84%', s: 13, d: 1.3 },
];

/**
 * SparklesText — headline framed by twinkling monochrome/blue four-point stars.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function SparklesText({ children, className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <span className={`relative inline-block font-semibold ${className}`}>
      {STARS.map((st, i) => (
        <motion.svg
          key={i}
          aria-hidden="true"
          viewBox="0 0 24 24"
          width={st.s}
          height={st.s}
          style={{ left: st.x, top: st.y }}
          animate={reduceMotion ? undefined : { scale: [0.6, 1.15, 0.6], opacity: [0.25, 1, 0.25], rotate: [0, 45, 90] }}
          transition={{ repeat: Infinity, duration: 2.2, delay: st.d, ease: 'easeInOut' }}
          className={`pointer-events-none absolute ${i % 2 === 0 ? 'text-[var(--component-accent)]' : 'text-[var(--text-primary)]'}`}
        >
          <path fill="currentColor" d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2Z" />
        </motion.svg>
      ))}
      <span className="relative z-10">{children}</span>
    </span>
  );
}
