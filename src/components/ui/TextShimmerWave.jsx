import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * TextShimmerWave — sequential wave luminance passing across individual letters.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function TextShimmerWave({ children = '', className = '' }) {
  const reduceMotion = useReducedMotion();
  const letters = String(children).split('');

  return (
    <span className={`inline-flex whitespace-pre font-semibold ${className}`} aria-label={children}>
      {letters.map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : {
                  color: ['var(--text-secondary)', 'var(--component-accent)', 'var(--text-secondary)'],
                  y: [0, -2, 0],
                }
          }
          transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.06, ease: 'easeInOut' }}
          className="inline-block"
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </span>
  );
}
