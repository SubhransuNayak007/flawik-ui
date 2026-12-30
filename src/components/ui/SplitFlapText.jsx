import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * SplitFlapText — mechanical departure-board tiles flipping each character cleanly into place.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function SplitFlapText({ text = 'FLAWIK', className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className={`inline-flex gap-1 ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <motion.span
          key={`${i}-${ch}`}
          aria-hidden="true"
          initial={reduceMotion ? false : { rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.28, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-12 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950 font-mono text-[22px] font-semibold text-white shadow-sm"
        >
          <span>{ch}</span>
          <span className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-black/70" />
        </motion.span>
      ))}
    </div>
  );
}
