import React from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

/**
 * ScrollProgressBar — GPU scaleX reading progress indicator linked to a scroll container.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function ScrollProgressBar({ containerRef, className = '' }) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ container: containerRef });
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: reduceMotion ? scrollYProgress : scaleX }}
      className={`h-1 w-full origin-left rounded-full bg-[var(--component-accent)] ${className}`}
    />
  );
}
