import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const PHRASES = ['Calm interfaces.', 'Built in React.', 'Zero noise.'];

/**
 * CultTypewriter — minimal cycling typewriter line with crisp blue cursor caret.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultTypewriter() {
  const reduceMotion = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [len, setLen] = useState(reduceMotion ? PHRASES[0].length : 0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const phrase = PHRASES[idx];
    const timer = window.setTimeout(() => {
      if (len < phrase.length) {
        setLen((n) => n + 1);
      } else {
        setLen(0);
        setIdx((i) => (i + 1) % PHRASES.length);
      }
    }, len < phrase.length ? 70 : 1200);
    return () => window.clearTimeout(timer);
  }, [idx, len, reduceMotion]);

  const text = reduceMotion ? PHRASES[0] : PHRASES[idx].slice(0, len);

  return (
    <div className="text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
      {text}
      <span aria-hidden="true" className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.12em] bg-[var(--component-accent)]" />
    </div>
  );
}
