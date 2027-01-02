import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const BEAM_PATHS = [
  'M -40 20 Q 180 90 680 10',
  'M -40 70 Q 220 140 680 60',
  'M -40 120 Q 260 190 680 110',
  'M -40 170 Q 300 220 680 155',
  'M -40 215 Q 340 245 680 200',
];

/**
 * AcBackgroundBeams — Sweeping curved SVG light streaks animating gracefully
 * over a monochrome stage.
 */
export default function AcBackgroundBeams({
  children,
  className = '',
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 ${className}`}
    >
      <svg
        viewBox="0 0 640 240"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {BEAM_PATHS.map((d, idx) => (
          <React.Fragment key={idx}>
            <path
              d={d}
              fill="none"
              stroke="var(--border)"
              strokeWidth="1"
              opacity="0.7"
            />
            {!reduceMotion && (
              <motion.path
                d={d}
                fill="none"
                stroke={idx === 2 ? 'var(--component-accent,#007aff)' : 'var(--text-primary)'}
                strokeWidth={idx === 2 ? 2 : 1.25}
                strokeDasharray="90 380"
                initial={{ strokeDashoffset: 470, opacity: 0.25 }}
                animate={{ strokeDashoffset: -470, opacity: [0.15, 0.85, 0.15] }}
                transition={{
                  duration: 4.5 + idx * 0.7,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: idx * 0.45,
                }}
              />
            )}
          </React.Fragment>
        ))}
      </svg>

      <div className="relative z-10 text-center">{children}</div>
    </div>
  );
}
