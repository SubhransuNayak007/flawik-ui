import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * SlidingNumber — mechanical vertical-drum digit roller for crisp odometer counters.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function SlidingNumber({ value = 0, className = '' }) {
  const reduceMotion = useReducedMotion();
  const digits = String(Math.max(0, Math.floor(value))).split('');

  return (
    <span className={`inline-flex overflow-hidden font-semibold tabular-nums leading-none ${className}`} aria-label={String(value)}>
      {digits.map((ch, idx) => {
        const num = Number(ch);
        return (
          <span key={`${digits.length - idx}`} className="relative inline-block h-[1em] w-[0.65em] overflow-hidden text-center" aria-hidden="true">
            <motion.span
              className="flex flex-col"
              animate={{ y: `${-num * 10}%` }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 28 }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                <span key={d} className="flex h-[1em] items-center justify-center">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
