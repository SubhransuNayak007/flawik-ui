import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * TextRoll — 3D rotating letter roll effect triggered on replay or mount.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function TextRoll({ text = 'Quiet craft', className = '' }) {
  const reduceMotion = useReducedMotion();
  const letters = String(text).split('');

  return (
    <span className={`inline-flex flex-wrap justify-center ${className}`} aria-label={text}>
      {letters.map((ch, i) => (
        <span
          key={`${i}-${ch}`}
          aria-hidden="true"
          className="relative inline-block overflow-hidden"
          style={{ perspective: 400 }}
        >
          <motion.span
            initial={reduceMotion ? false : { rotateX: 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{
              delay: reduceMotion ? 0 : i * 0.04,
              duration: 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block origin-bottom"
          >
            {ch === ' ' ? '\u00A0' : ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
