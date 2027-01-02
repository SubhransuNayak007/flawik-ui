import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

const DURATION_S = 0.56;
const MS = 1000;
const EASE = [0.22, 1, 0.36, 1];

/**
 * SmoothBlurOutUp — words arrive from a gentle blur and upward drift.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothBlurOutUp({
  children = '',
  className = '',
  delay = 0,
  stagger = 28,
  triggerOnView = false,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = Boolean(useReducedMotion());
  const play = (!triggerOnView || inView) && !shouldReduceMotion;
  const words = String(children).split(' ');

  return (
    <span className={className} ref={ref}>
      <span className="sr-only">{children}</span>
      {words.map((word, index) => (
        <span key={index}>
          <motion.span
            animate={
              play ? { filter: 'blur(0px)', opacity: 1, y: 0 } : undefined
            }
            aria-hidden="true"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { filter: 'blur(6px)', opacity: 0, y: 10 }
            }
            key={shouldReduceMotion ? 'static' : 'motion'}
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
            {word}
          </motion.span>
          {index < words.length - 1 && (
            <span
              aria-hidden="true"
              style={{ display: 'inline-block', whiteSpace: 'pre' }}
            >
              {' '}
            </span>
          )}
        </span>
      ))}
    </span>
  );
}
