import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * MorphingText — blur-crossfading headline cycling cleanly through a list of words.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MorphingText({ words = ['Calm', 'Crisp', 'Tactile'], interval = 2200, className = '' }) {
  const reduceMotion = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (reduceMotion || words.length <= 1) return undefined;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(t);
  }, [words.length, interval, reduceMotion]);

  return (
    <span className={`inline-flex min-h-[1.2em] items-center justify-center font-semibold ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[idx]}
          initial={reduceMotion ? false : { opacity: 0, filter: 'blur(8px)', scale: 0.96 }}
          animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, filter: 'blur(8px)', scale: 1.04 }}
          transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
