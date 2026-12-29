import React, { useId, useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * TextMorph — morphs matching characters smoothly into their new positions
 * using shared Framer Motion layoutId keys.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function TextMorph({ children = '', className = '' }) {
  const id = useId();
  const reduceMotion = useReducedMotion();

  const chars = useMemo(() => {
    const counts = {};
    return String(children)
      .split('')
      .map((ch) => {
        const lower = ch.toLowerCase();
        counts[lower] = (counts[lower] || 0) + 1;
        return { ch, key: `${id}-${lower}-${counts[lower]}` };
      });
  }, [children, id]);

  return (
    <span className={`inline-flex whitespace-pre ${className}`} aria-label={children}>
      <AnimatePresence mode="popLayout" initial={false}>
        {chars.map(({ ch, key }) => (
          <motion.span
            key={key}
            layoutId={key}
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28, mass: 0.4 }}
            className="inline-block"
          >
            {ch === ' ' ? '\u00A0' : ch}
          </motion.span>
        ))}
      </AnimatePresence>
    </span>
  );
}
