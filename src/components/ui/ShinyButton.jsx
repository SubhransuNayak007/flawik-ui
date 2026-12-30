import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * ShinyButton — tactile pill button with a looping diagonal highlight beam.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function ShinyButton({ children, onClick, className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative overflow-hidden rounded-xl bg-[var(--component-accent-fill)] px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ x: ['-160%', '220%'] }}
          transition={{ repeat: Infinity, repeatDelay: 1.6, duration: 1.1, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-1/2 skew-x-[-20deg] bg-white/30"
        />
      )}
    </button>
  );
}
