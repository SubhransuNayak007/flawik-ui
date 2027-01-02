import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const SCRAMBLE_POOL = '!<>-_\\/[]{}—=+*^?#';

export default function RbScrambledText({
  text = 'Biscuit guards the quiet catalog of interactive components.',
  radius = 75,
  className = '',
}) {
  const reduced = useReducedMotion();
  const boxRef = useRef(null);
  const [tick, setTick] = useState(0);
  const [pointer, setPointer] = useState(null);
  const chars = Array.from(text);

  const handleMove = (e) => {
    if (reduced || !boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      w: rect.width || 1,
    });
    setTick((t) => t + 1);
  };

  return (
    <p
      ref={boxRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setPointer(null)}
      className={`cursor-default text-center leading-relaxed font-normal text-[var(--text-primary)] select-none ${className}`}
      aria-label={text}
    >
      {chars.map((ch, i) => {
        if (ch === ' ') return ' ';
        let scrambled = false;
        if (pointer) {
          const approxX = ((i % 34) / 34) * pointer.w;
          const approxY = Math.floor(i / 34) * 26 + 20;
          if (Math.hypot(pointer.x - approxX, pointer.y - approxY) < radius) {
            scrambled = true;
          }
        }
        return (
          <span
            key={i}
            aria-hidden="true"
            className={scrambled ? 'text-[var(--component-accent,#007aff)]' : undefined}
          >
            {scrambled ? SCRAMBLE_POOL[(i + tick) % SCRAMBLE_POOL.length] : ch}
          </span>
        );
      })}
    </p>
  );
}
