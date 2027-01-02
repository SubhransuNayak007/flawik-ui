import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const STARS = 60;

/**
 * AcGlowingStars — Card matrix of subtle star dots that pulse in a wave
 * pattern and brighten into the blue accent around hovered cells.
 */
export default function AcGlowingStars({
  title = 'Constellation Index',
  description = 'Hover the star matrix to illuminate nearby library nodes.',
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [pulseTick, setPulseTick] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const iv = setInterval(() => {
      setPulseTick((t) => (t + 1) % STARS);
    }, 160);
    return () => clearInterval(iv);
  }, [reduceMotion]);

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm ${className}`}
    >
      <div
        className="mb-4 grid grid-cols-12 gap-2 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3.5"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {Array.from({ length: STARS }).map((_, idx) => {
          const isWave = !reduceMotion && Math.abs((idx % 15) - (pulseTick % 15)) <= 1;
          const isNearHover =
            hoveredIdx !== null &&
            (idx === hoveredIdx ||
              Math.abs((idx % 12) - (hoveredIdx % 12)) +
                Math.abs(Math.floor(idx / 12) - Math.floor(hoveredIdx / 12)) <=
                1);

          return (
            <motion.span
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              animate={{
                scale: isNearHover ? 1.55 : isWave ? 1.25 : 1,
                opacity: isNearHover ? 1 : isWave ? 0.75 : 0.3,
              }}
              transition={{ duration: 0.2 }}
              className="mx-auto h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: isNearHover
                  ? 'var(--component-accent,#007aff)'
                  : 'var(--text-primary)',
              }}
            />
          );
        })}
      </div>

      <h3 className="text-sm font-semibold text-[var(--text-primary)]">{title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
        {description}
      </p>
    </div>
  );
}
