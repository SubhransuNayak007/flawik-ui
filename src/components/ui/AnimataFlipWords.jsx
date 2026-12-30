import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const WORDS = ['crisp', 'calm', 'fast', 'quiet'];

/**
 * AnimataFlipWords — inline sentence phrase cycling animated emphasis adjectives.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFlipWords() {
  const reduceMotion = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % WORDS.length), 2000);
    return () => window.clearInterval(t);
  }, [reduceMotion]);

  return (
    <p className="text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
      Build{' '}
      <span className="inline-flex min-w-[3.4em] justify-center overflow-hidden align-bottom text-[var(--component-accent)]">
        <AnimatePresence mode="wait">
          <motion.span
            key={WORDS[idx]}
            initial={reduceMotion ? false : { y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {WORDS[idx]}
          </motion.span>
        </AnimatePresence>
      </span>{' '}
      UI
    </p>
  );
}
