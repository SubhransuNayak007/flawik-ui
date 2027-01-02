import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * KokonutCradleText — Newton's cradle typography where pulling/clicking the first or last letter transfers momentum across the word.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutCradleText({
  text = 'Whisker',
  intro = true,
  className = '',
  ...props
}) {
  const letters = Array.from(text);
  const [pulseKey, setPulseKey] = useState(intro ? 1 : 0);
  const [side, setSide] = useState('left');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!intro) return undefined;
    const t = setTimeout(() => setPulseKey((k) => k + 1), 150);
    return () => clearTimeout(t);
  }, [intro]);

  const trigger = (dir) => {
    setSide(dir);
    setPulseKey((k) => k + 1);
  };

  return (
    <div className={`inline-flex flex-col items-center gap-3 select-none ${className}`} {...props}>
      <div className="h-px w-48 bg-[var(--border-strong)]" aria-hidden="true" />
      <div className="flex items-start gap-1">
        {letters.map((char, i) => {
          const isFirst = i === 0;
          const isLast = i === letters.length - 1;
          const swingLeft = side === 'left' && isFirst;
          const swingRight = side === 'right' && isLast;
          const angle = swingLeft ? [-26, 0, -14, 0, -5, 0] : swingRight ? [26, 0, 14, 0, 5, 0] : [0, 0, 0];
          const delay =
            side === 'left'
              ? isLast
                ? 0.28
                : 0
              : isFirst
                ? 0.28
                : 0;
          const recoil =
            side === 'left' && isLast
              ? [0, 22, 0, 11, 0, 4, 0]
              : side === 'right' && isFirst
                ? [0, -22, 0, -11, 0, -4, 0]
                : angle;

          return (
            <div key={i} className="flex flex-col items-center">
              <div className="h-4 w-px bg-[var(--border)]" aria-hidden="true" />
              <motion.button
                key={`${pulseKey}-${i}`}
                type="button"
                onClick={() => trigger(i < letters.length / 2 ? 'left' : 'right')}
                aria-label={`Swing letter ${char}`}
                animate={
                  reduceMotion || pulseKey === 0
                    ? undefined
                    : { rotate: isFirst || isLast ? recoil : 0 }
                }
                transition={{ duration: 1.4, delay, ease: 'easeInOut' }}
                style={{ transformOrigin: '50% -16px' }}
                className="cursor-pointer rounded px-0.5 text-[28px] font-semibold leading-none tracking-tight text-[var(--text-primary)] hover:text-[var(--component-accent,#007aff)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.button>
            </div>
          );
        })}
      </div>
      <span className="text-[11px] text-[var(--text-subtle)]">Click an outer letter to swing</span>
    </div>
  );
}
