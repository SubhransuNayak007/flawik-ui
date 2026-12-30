import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * WaveReveal — clipped baseline slide-up letter animation with crisp wave stagger.
 * Adapted from codse/animata (MIT).
 */
export default function WaveReveal({ text = 'Sunbeam', replayKey = 0, className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <span key={replayKey} className={`inline-flex overflow-hidden font-semibold ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          initial={reduceMotion ? false : { y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.42, delay: i * 0.045, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </span>
  );
}
