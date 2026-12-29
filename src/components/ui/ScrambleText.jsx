import React, { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*';

/**
 * Character-by-character randomized scramble text effect.
 * Triggers on mount, hover, or click, and resolves instantly under reduced motion.
 */
export default function ScrambleText({ text = 'Built for speed', className = '' }) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef(0);

  const run = useCallback(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }
    window.cancelAnimationFrame(frameRef.current);
    const total = text.length;
    const start = performance.now();
    const duration = Math.max(420, total * 34);

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const locked = Math.floor(progress * total);
      let next = '';
      for (let i = 0; i < total; i++) {
        const ch = text[i];
        if (ch === ' ' || i < locked) next += ch;
        else next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setDisplay(next);
      if (progress < 1) frameRef.current = window.requestAnimationFrame(tick);
      else setDisplay(text);
    };

    frameRef.current = window.requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => () => window.cancelAnimationFrame(frameRef.current), []);

  return (
    <button
      type="button"
      onPointerEnter={run}
      onClick={run}
      onFocus={run}
      className={`cursor-pointer bg-transparent p-0 text-left font-mono tracking-[-0.02em] outline-none focus-visible:underline ${className}`}
    >
      {display}
    </button>
  );
}
