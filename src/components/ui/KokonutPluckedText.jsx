import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * KokonutPluckedText — guitar-string typography that bows and vibrates when strummed or clicked.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutPluckedText({
  text = 'Good vibrations',
  strum = true,
  className = '',
  ...props
}) {
  const letters = Array.from(text);
  const [pluckAt, setPluckAt] = useState(-1);
  const [pluckKey, setPluckKey] = useState(0);
  const reduceMotion = useReducedMotion();

  const triggerPluck = (idx) => {
    setPluckAt(idx);
    setPluckKey((k) => k + 1);
  };

  return (
    <div
      className={`inline-flex flex-col items-center gap-2 select-none ${className}`}
      {...props}
    >
      <div className="relative flex items-center px-2 py-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[var(--border-strong)]"
        />
        <div className="relative flex items-center">
          {letters.map((char, idx) => {
            const dist = pluckAt >= 0 ? Math.abs(idx - pluckAt) : 99;
            const amp = dist < 5 ? (1 - dist / 5) * 10 : 0;
            return (
              <motion.span
                key={`${pluckKey}-${idx}`}
                onMouseEnter={() => strum && triggerPluck(idx)}
                onClick={() => triggerPluck(idx)}
                animate={
                  reduceMotion || amp === 0
                    ? { y: 0 }
                    : { y: [0, -amp, amp * 0.75, -amp * 0.45, amp * 0.2, 0] }
                }
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="inline-block cursor-pointer text-[24px] font-semibold tracking-tight text-[var(--text-primary)] hover:text-[var(--component-accent,#007aff)]"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            );
          })}
        </div>
      </div>
      <span className="text-[11px] text-[var(--text-subtle)]">Sweep across the line to strum</span>
    </div>
  );
}
