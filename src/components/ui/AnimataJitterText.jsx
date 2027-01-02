import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataJitterText — subtle playful micro-tremor loop on inline display text.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataJitterText({ text = 'Purring', duration = 0.6, className = '' }) {
  const reduceMotion = useReducedMotion();

  return (
    <div>
      <motion.span
        className={cn('inline-block text-2xl font-semibold text-[var(--text-primary)]', className)}
        animate={
          reduceMotion
            ? undefined
            : {
                y: [1.5, 1, -1, 1.5, -1.5, 1, -0.5, 0],
                x: [0, -1, 1.5, -1.5, 1, -1, 0.5, 0],
                rotate: [0.5, -1.5, 1, -1.5, 1, -1, 1, 0],
              }
        }
        transition={{
          repeat: Infinity,
          repeatDelay: 0.5,
          repeatType: 'reverse',
          ease: 'easeInOut',
          duration,
        }}
      >
        {text}
      </motion.span>
    </div>
  );
}
