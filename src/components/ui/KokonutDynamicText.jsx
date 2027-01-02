import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const DEFAULT_GREETINGS = [
  { text: 'Meow', lang: 'en' },
  { text: 'Miaou', lang: 'fr' },
  { text: 'Miau', lang: 'es' },
  { text: 'Nyaa', lang: 'ja' },
  { text: 'Miao', lang: 'it' },
];

/**
 * KokonutDynamicText — cycling greeting typography with smooth vertical crossfade and language tags.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutDynamicText({
  greetings = DEFAULT_GREETINGS,
  intervalMs = 1800,
  className = '',
}) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % greetings.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [greetings.length, intervalMs]);

  const current = greetings[index] || greetings[0];

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="h-2 w-2 rounded-full bg-[var(--component-accent,#007aff)]" aria-hidden="true" />
      <div className="relative h-9 min-w-[120px] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current.text}
            lang={current.lang}
            initial={reduceMotion ? false : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { y: -16, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-0 flex items-center text-[26px] font-semibold tracking-tight text-[var(--text-primary)]"
          >
            {current.text}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
