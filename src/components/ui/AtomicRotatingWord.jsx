import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const TERMS = ['Interfaces', 'Shaders', 'Controls', 'Tokens'];

/**
 * AtomicRotatingWord — smooth vertical word rotator for hero lead lines.
 * Adapted from michellesijiama/atomicmotion-ui (MIT).
 */
export default function AtomicRotatingWord() {
  const reduceMotion = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % TERMS.length), 2100);
    return () => window.clearInterval(t);
  }, [reduceMotion]);

  return (
    <div className="text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
      Crafted{' '}
      <span className="inline-flex min-w-[4.5em] justify-start overflow-hidden align-bottom text-[var(--component-accent)]">
        <AnimatePresence mode="wait">
          <motion.span
            key={TERMS[idx]}
            initial={reduceMotion ? false : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            {TERMS[idx]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}
