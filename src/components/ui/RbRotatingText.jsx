import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function RbRotatingText({
  prefix = 'Built for',
  words = ['curious cats', 'clean libraries', 'fast interfaces', 'quiet mornings'],
  intervalMs = 2200,
  className = '',
}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced || words.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs, reduced, words.length]);

  const current = words[index % words.length] || '';

  return (
    <div className={`inline-flex items-center gap-2 font-semibold text-[var(--text-primary)] ${className}`}>
      <span>{prefix}</span>
      <span className="relative inline-flex overflow-hidden rounded-xl bg-[var(--component-accent-fill,#0071eb)] px-3 py-1 text-white">
        <AnimatePresence mode="wait">
          <motion.span
            key={current}
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            {current}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}
