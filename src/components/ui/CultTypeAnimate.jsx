import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_PROMPTS = [
  'a sleepy tabby curled on a warm keyboard',
  'a spring-driven dock built for monochrome UI',
  'two kittens chasing a cursor across the screen',
  'a crisp command palette with keyboard focus',
  'a quiet catalog of copy-paste React components',
];

/**
 * CultTypeAnimate — looping typewriter prompt pill with blinking caret.
 * Adapted from nolly-studio/cult-ui (MIT) into Flawik's monochrome + blue token system.
 */
export default function CultTypeAnimate({
  prefix = 'Build ',
  phrases = DEFAULT_PROMPTS,
  typeSpeedMs = 38,
  eraseSpeedMs = 22,
  holdMs = 1500,
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(reduceMotion ? phrases[0].length : 0);
  const [deleting, setDeleting] = useState(false);

  const activePhrase = phrases[phraseIdx % phrases.length] || '';

  useEffect(() => {
    if (reduceMotion) return undefined;

    let timer;
    if (!deleting && charCount < activePhrase.length) {
      timer = window.setTimeout(() => setCharCount((c) => c + 1), typeSpeedMs);
    } else if (!deleting && charCount === activePhrase.length) {
      timer = window.setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && charCount > 0) {
      timer = window.setTimeout(() => setCharCount((c) => c - 1), eraseSpeedMs);
    } else if (deleting && charCount === 0) {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % phrases.length);
    }

    return () => window.clearTimeout(timer);
  }, [activePhrase.length, charCount, deleting, eraseSpeedMs, holdMs, phrases.length, reduceMotion, typeSpeedMs]);

  const shown = reduceMotion ? activePhrase : activePhrase.slice(0, charCount);

  return (
    <div
      className={`inline-flex min-h-[52px] w-full max-w-[460px] items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-[14px] text-[var(--text-primary)] shadow-sm ${className}`}
      aria-live="polite"
    >
      <span className="font-semibold text-[var(--text-secondary)]">{prefix}</span>
      <span className="ml-1 truncate font-semibold text-[var(--text-primary)]">{shown}</span>
      <motion.span
        aria-hidden="true"
        className="ml-0.5 inline-block h-4 w-[2px] shrink-0 rounded-full bg-[var(--component-accent,#007AFF)]"
        animate={reduceMotion ? { opacity: 1 } : { opacity: [1, 1, 0, 0] }}
        transition={{
          duration: 1,
          repeat: Infinity,
          times: [0, 0.5, 0.5, 1],
          ease: 'linear',
        }}
      />
    </div>
  );
}
