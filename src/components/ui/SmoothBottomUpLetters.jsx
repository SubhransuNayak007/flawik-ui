import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

const DURATION_S = 0.4;
const MS = 1000;
const EASE = [0.18, 1, 0.32, 1];

/**
 * SmoothBottomUpLetters — characters rise from below in a crisp staircase without blur.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothBottomUpLetters({
  children = '',
  className = '',
  delay = 0,
  stagger = 88,
  triggerOnView = false,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = Boolean(useReducedMotion());
  const play = (!triggerOnView || inView) && !shouldReduceMotion;
  const characters = Array.from(String(children));

  return (
    <span className={className} ref={ref}>
      <span className="sr-only">{children}</span>
      {characters.map((char, index) => (
        <motion.span
          animate={play ? { opacity: 1, y: 0 } : undefined}
          aria-hidden="true"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 46 }}
          key={`${shouldReduceMotion ? 'static' : 'motion'}-${index}`}
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  delay: delay / MS + (index * stagger) / MS,
                  duration: DURATION_S,
                  ease: EASE,
                }
          }
        >
          {char === ' ' ? '\u00A0' : String(char)}
        </motion.span>
      ))}
    </span>
  );
}
