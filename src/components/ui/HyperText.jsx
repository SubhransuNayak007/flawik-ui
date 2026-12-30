import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/**
 * HyperText — hover- or button-triggered uppercase glyph decrypt effect.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function HyperText({ text = 'FLAWIK', className = '' }) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (reduceMotion || runId === 0) return undefined;
    let step = 0;
    const timer = window.setInterval(() => {
      step += 0.5;
      setDisplay(
        text
          .split('')
          .map((ch, idx) => (ch === ' ' ? ' ' : idx < step ? text[idx] : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join('')
      );
      if (step >= text.length) {
        window.clearInterval(timer);
        setDisplay(text);
      }
    }, 30);
    return () => window.clearInterval(timer);
  }, [runId, text, reduceMotion]);

  return (
    <button
      type="button"
      onMouseEnter={() => setRunId((n) => n + 1)}
      onClick={() => setRunId((n) => n + 1)}
      className={`font-mono font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent)] ${className}`}
      aria-label={text}
    >
      {reduceMotion ? text : display}
    </button>
  );
}
