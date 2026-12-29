import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function DigitColumn({ digit, reduceMotion }) {
  return (
    <span className="relative inline-block h-[1.2em] w-[0.66em] overflow-hidden align-middle">
      <motion.span
        initial={false}
        animate={{ y: `-${digit * 10}%` }}
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 }}
        className="flex flex-col leading-[1.2em]"
      >
        {DIGITS.map((d) => (
          <span key={d} className="flex h-[1.2em] shrink-0 items-center justify-center tabular-nums">
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Spring-animated rolling odometer counter.
 * Each digit smoothly slides vertically on change using GPU transforms.
 */
export default function RollingCounter({ value = 0, prefix = '', suffix = '', className = '' }) {
  const safe = Math.max(0, Math.round(value));
  const chars = String(safe).split('');
  const reduceMotion = useReducedMotion();

  return (
    <span
      className={`inline-flex items-center font-mono font-semibold leading-none tracking-[-0.03em] text-[var(--text-primary)] ${className}`}
      aria-label={`${prefix}${safe}${suffix}`}
    >
      {prefix && <span>{prefix}</span>}
      {chars.map((char, idx) => (
        <DigitColumn key={`${chars.length}-${idx}`} digit={Number(char)} reduceMotion={reduceMotion} />
      ))}
      {suffix && <span className="ml-0.5">{suffix}</span>}
    </span>
  );
}
