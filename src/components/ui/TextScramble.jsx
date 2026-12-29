import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/**
 * TextScramble — decodes a target string character by character using rapid glyph cycling.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function TextScramble({ text = '', trigger = 0, duration = 600, className = '' }) {
  const reduceMotion = useReducedMotion();
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (reduceMotion) return undefined;
    let frame = 0;
    const steps = Math.max(1, Math.round(duration / 32));
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = frame / steps;
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx / text.length < progress) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');
      setOutput(next);
      if (frame >= steps) {
        window.clearInterval(timer);
        setOutput(text);
      }
    }, 32);
    return () => window.clearInterval(timer);
  }, [text, trigger, duration, reduceMotion]);

  return (
    <span className={`font-mono ${className}`} aria-label={text}>
      {reduceMotion ? text : output}
    </span>
  );
}
