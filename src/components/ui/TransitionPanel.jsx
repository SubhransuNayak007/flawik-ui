import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * TransitionPanel — directional animated content stepper.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function TransitionPanel({ activeIndex = 0, panels = [], className = '' }) {
  const reduceMotion = useReducedMotion();
  const safe = Math.max(0, Math.min(panels.length - 1, activeIndex));

  return (
    <div className={`overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={safe}
          initial={reduceMotion ? false : { opacity: 0, y: 12, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, filter: 'blur(4px)' }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {panels[safe]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
