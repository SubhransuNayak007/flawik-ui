import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const CLIP_PRESETS = {
  diagonal: {
    from: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
    to: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
  },
  iris: {
    from: 'circle(0% at 50% 50%)',
    to: 'circle(75% at 50% 50%)',
  },
  split: {
    from: 'inset(50% 0% 50% 0%)',
    to: 'inset(0% 0% 0% 0%)',
  },
  slide: {
    from: 'inset(0% 100% 0% 0%)',
    to: 'inset(0% 0% 0% 0%)',
  },
};

/**
 * Geometric CSS clip-path reveal animation container.
 */
export default function ClipPathReveal({ preset = 'iris', replayKey = 0, children, className = '' }) {
  const { from, to } = CLIP_PRESETS[preset] || CLIP_PRESETS.iris;
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      key={`${preset}-${replayKey}`}
      initial={reduceMotion ? false : { clipPath: from, opacity: 0.7 }}
      animate={{ clipPath: to, opacity: 1 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
