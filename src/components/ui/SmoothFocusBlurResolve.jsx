import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const DURATION_S = 0.76;
const EASE = [0.22, 1, 0.36, 1];

/**
 * SmoothFocusBlurResolve — whole-text entrance pulling from heavy blur to
 * crisp resolution with a subtle upward drift and scale settle.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFocusBlurResolve({
  children,
  className = '',
  delay = 0,
  triggerOnView = false,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = Boolean(useReducedMotion());
  const play = (!triggerOnView || inView) && !shouldReduceMotion;

  return (
    <span className={className} ref={ref}>
      <span className="sr-only">{children}</span>
      <motion.span
        key={shouldReduceMotion ? 'static' : 'motion'}
        animate={play ? { filter: 'blur(0px)', opacity: 1, scale: 1, y: 0 } : undefined}
        aria-hidden="true"
        initial={
          shouldReduceMotion
            ? { filter: 'blur(0px)', opacity: 1, scale: 1, y: 0 }
            : { filter: 'blur(14px)', opacity: 0, scale: 1.01, y: 14 }
        }
        style={{ display: 'inline-block' }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { delay: delay / 1000, duration: DURATION_S, ease: EASE }
        }
      >
        {children}
      </motion.span>
    </span>
  );
}
