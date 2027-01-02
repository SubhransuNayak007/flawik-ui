import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const ENTER_DURATION_S = 0.42;
const EXIT_DURATION_S = 0.26;
const ENTER_EASE = [0.2, 0, 0, 1];
const EXIT_EASE = [0.4, 0, 1, 1];

/**
 * SmoothFadeThrough — Material-style phrase cycling where old text fades
 * out cleanly before the next phrase fades in.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFadeThrough({
  phrases = [],
  className = '',
  interval = 2500,
}) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || phrases.length <= 1) return undefined;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, interval);
    return () => clearInterval(id);
  }, [shouldReduceMotion, phrases.length, interval]);

  const current = phrases[index] ?? '';

  return (
    <span aria-live="polite" className={className} style={{ display: 'inline-block', position: 'relative' }}>
      <AnimatePresence key={shouldReduceMotion ? 'static' : 'motion'} mode="wait">
        <motion.span
          key={index}
          animate={{ filter: 'blur(0px)', opacity: 1, scale: 1, y: 0 }}
          exit={{
            filter: 'blur(0px)',
            opacity: 0,
            scale: 1,
            transition: { duration: EXIT_DURATION_S, ease: EXIT_EASE },
            y: -4,
          }}
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { filter: 'blur(2px)', opacity: 0, scale: 0.99, y: 6 }
          }
          style={{ display: 'inline-block' }}
          transition={
            shouldReduceMotion ? { duration: 0 } : { duration: ENTER_DURATION_S, ease: ENTER_EASE }
          }
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
