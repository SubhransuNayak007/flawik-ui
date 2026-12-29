import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * TextEffect — staggered per-word entrance animation with blur-to-crisp settle.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function TextEffect({ text = '', replayKey = 0, className = '' }) {
  const reduceMotion = useReducedMotion();
  const words = text.split(' ');

  return (
    <span key={replayKey} className={`inline-flex flex-wrap justify-center gap-x-[0.28em] ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={reduceMotion ? false : { opacity: 0, y: 10, filter: 'blur(5px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.36, delay: i * 0.055, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
