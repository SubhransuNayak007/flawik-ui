import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * InViewReveal — gentle GPU-composited entrance animation triggered when scrolled into view.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function InViewReveal({ children, replayKey = 0, delay = 0, className = '' }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      key={replayKey}
      initial={reduceMotion ? false : { opacity: 0, y: 18, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
