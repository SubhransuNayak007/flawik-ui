import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * MagicKineticText — bold stacked headline expanding letter-spacing gently on hover.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicKineticText({ text = 'FLAWIK' }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      whileHover={reduceMotion ? undefined : { letterSpacing: '0.16em' }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="cursor-default select-none text-[42px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[52px]"
    >
      {text}
    </motion.span>
  );
}
