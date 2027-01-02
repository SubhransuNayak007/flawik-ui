import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const DEFAULT_WORDS = ['Miso', 'Yuzu', 'Kuro', 'Sora'];

/**
 * AnimataCycleText — inline code-styled word cycler with crisp vertical slide transitions.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCycleText({
  words = DEFAULT_WORDS,
  prefix = 'library.find(',
  suffix = ')',
  intervalMs = 1400,
}) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const total = words.length;

  useEffect(() => {
    if (reduceMotion || total <= 1) return undefined;
    const interval = setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, intervalMs);
    return () => clearInterval(interval);
  }, [total, intervalMs, reduceMotion]);

  return (
    <div className="inline-flex items-center font-mono text-lg text-[var(--text-secondary)]">
      <span>{prefix}</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={`words_${index}`}
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
          transition={{ duration: reduceMotion ? 0 : 0.16 }}
          className="inline-block font-semibold text-[var(--component-accent)]"
        >
          &quot;{words[index]}&quot;
        </motion.span>
      </AnimatePresence>
      <span>{suffix}</span>
    </div>
  );
}
