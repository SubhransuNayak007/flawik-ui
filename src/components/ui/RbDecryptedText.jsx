import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';

export default function RbDecryptedText({
  text = 'INDEX: FELINE-042',
  speed = 40,
  className = '',
}) {
  const reduced = useReducedMotion();
  const [revealed, setRevealed] = useState(0);
  const [tick, setTick] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (reduced) return;
    let count = 0;
    const id = setInterval(() => {
      count += 1;
      setTick((t) => t + 1);
      setRevealed(count);
      if (count >= text.length) {
        clearInterval(id);
      }
    }, speed);
    return () => clearInterval(id);
  }, [hovered, reduced, speed, text]);

  const activeRevealed = reduced ? text.length : revealed;
  const chars = Array.from(text);

  return (
    <span
      onMouseEnter={() => setHovered((h) => !h)}
      className={`inline-block cursor-default font-mono font-semibold tracking-wide text-[var(--text-primary)] ${className}`}
      aria-label={text}
    >
      {chars.map((ch, i) => {
        if (ch === ' ') return <span key={i}>{'\u00A0'}</span>;
        const done = i < activeRevealed;
        const display = done ? ch : CHARSET[(i * 11 + tick * 7) % CHARSET.length];
        return (
          <span
            key={i}
            aria-hidden="true"
            className={done ? 'text-[var(--text-primary)]' : 'text-[var(--component-accent,#007aff)]'}
          >
            {display}
          </span>
        );
      })}
    </span>
  );
}
