import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export default function RbShuffle({
  text = 'CATNIP ARCHIVE',
  triggerKey = 0,
  stepMs = 36,
  className = '',
}) {
  const reduced = useReducedMotion();
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (reduced) return;

    let step = 0;
    const totalSteps = text.length * 3;
    const id = setInterval(() => {
      step += 1;
      const locked = Math.floor(step / 3);
      const next = Array.from(text)
        .map((ch, i) => {
          if (ch === ' ') return ' ';
          if (i < locked) return ch;
          return GLYPHS[(i * 7 + step * 5) % GLYPHS.length];
        })
        .join('');
      setOutput(next);
      if (step >= totalSteps) {
        setOutput(text);
        clearInterval(id);
      }
    }, stepMs);

    return () => clearInterval(id);
  }, [reduced, stepMs, text, triggerKey]);

  return (
    <span className={`inline-block font-semibold tracking-wider text-[var(--text-primary)] tabular-nums ${className}`}>
      {reduced ? text : output}
    </span>
  );
}
