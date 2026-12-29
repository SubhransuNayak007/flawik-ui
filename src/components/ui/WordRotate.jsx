import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * WordRotate — vertical rotating word switcher powered by Framer Motion.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function WordRotate({ words = [], duration = 2000, className = '' }) {
  const [idx, setIdx] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (words.length <= 1 || reduceMotion) return undefined;
    const id = window.setInterval(() => setIdx((i) => (i + 1) % words.length), duration);
    return () => window.clearInterval(id);
  }, [words.length, duration, reduceMotion]);

  return (
    <span className={`inline-flex overflow-hidden align-bottom ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[idx]}
          initial={reduceMotion ? false : { opacity: 0, y: -22 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
