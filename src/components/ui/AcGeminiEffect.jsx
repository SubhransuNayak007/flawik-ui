import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const PATH_DEFS = [
  'M 0 36 C 140 36, 200 110, 320 110 C 440 110, 500 36, 640 36',
  'M 0 72 C 150 72, 210 110, 320 110 C 430 110, 490 72, 640 72',
  'M 0 110 L 640 110',
  'M 0 148 C 150 148, 210 110, 320 110 C 430 110, 490 148, 640 148',
  'M 0 184 C 140 184, 200 110, 320 110 C 440 110, 500 184, 640 184',
];

/**
 * AcGeminiEffect — Smooth SVG ribbon convergence paths glowing from spread
 * inputs into a central luminous node, driven by a normalized progress [0..1].
 */
export default function AcGeminiEffect({
  progress = 0.65,
  title = 'Flawik Signal Bus',
  subtitle = 'Five independent cat telemetry streams converging into one component token.',
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-8 ${className}`}
    >
      <div className="mb-4 text-center">
        <h3 className="text-base font-semibold text-[var(--text-primary)]">{title}</h3>
        <p className="mt-1 max-w-md text-xs text-[var(--text-secondary)]">{subtitle}</p>
      </div>

      <div className="relative w-full max-w-xl">
        <svg
          viewBox="0 0 640 220"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Converging signal paths"
        >
          {/* Base neutral tracks */}
          {PATH_DEFS.map((d, i) => (
            <path
              key={`base-${i}`}
              d={d}
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth={1.5}
              strokeLinecap="round"
            />
          ))}

          {/* Active accent paths */}
          {PATH_DEFS.map((d, i) => {
            const isCenter = i === 2;
            return (
              <motion.path
                key={`glow-${i}`}
                d={d}
                fill="none"
                stroke={isCenter ? 'var(--component-accent,#007aff)' : 'var(--text-primary)'}
                strokeWidth={isCenter ? 2.5 : 1.75}
                strokeLinecap="round"
                initial={false}
                animate={{
                  pathLength: reduceMotion ? 1 : clamped,
                  opacity: isCenter ? 0.95 : 0.45 + clamped * 0.4,
                }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              />
            );
          })}

          {/* Central convergence node */}
          <motion.circle
            cx="320"
            cy="110"
            r="14"
            fill="var(--elevated)"
            stroke="var(--component-accent,#007aff)"
            strokeWidth="2"
            animate={{ scale: 0.85 + clamped * 0.25 }}
            transition={{ duration: 0.2 }}
          />
          <circle
            cx="320"
            cy="110"
            r="4.5"
            fill="var(--component-accent,#007aff)"
          />
        </svg>
      </div>
    </div>
  );
}
