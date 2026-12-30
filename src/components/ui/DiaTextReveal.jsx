import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * DiaTextReveal — clean diagonal clip-path wipe revealing headline copy.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function DiaTextReveal({ text = '', replayKey = 0, className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      key={replayKey}
      initial={reduceMotion ? false : { clipPath: 'polygon(0 0, 0 0, -25% 100%, 0 100%)', opacity: 0.4 }}
      animate={{ clipPath: 'polygon(0 0, 125% 0, 100% 100%, 0 100%)', opacity: 1 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-block font-semibold ${className}`}
    >
      {text}
    </motion.span>
  );
}
