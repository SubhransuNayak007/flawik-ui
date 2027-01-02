import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

function Letter({ letter, className, reduceMotion }) {
  const [code, setCode] = useState(() => letter.toUpperCase().charCodeAt(0));

  useEffect(() => {
    if (reduceMotion) {
      setCode(letter.toUpperCase().charCodeAt(0));
      return undefined;
    }
    let count = Math.floor(Math.random() * 10) + 5;
    const interval = setInterval(() => {
      setCode(Math.floor(Math.random() * 26) + 65);
      count -= 1;
      if (count <= 0) {
        setCode(letter.toUpperCase().charCodeAt(0));
        clearInterval(interval);
      }
    }, 24);
    return () => clearInterval(interval);
  }, [letter, reduceMotion]);

  const char = String.fromCharCode(code);

  return (
    <span className={cn('inline-block min-w-[1ch] text-center font-mono text-[var(--text-primary)]', className)}>
      {char === ' ' ? '\u00A0' : char}
    </span>
  );
}

/**
 * AnimataGibberishText — per-character scramble decode effect that resolves into the target string.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataGibberishText({ text = 'FLAWIK', className = '' }) {
  const reduceMotion = useReducedMotion();

  return (
    <span className="inline-flex">
      {text.split('').map((letter, index) => (
        <Letter className={className} letter={letter} reduceMotion={reduceMotion} key={`${index}-${letter}`} />
      ))}
    </span>
  );
}
