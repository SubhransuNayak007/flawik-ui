import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CultStripeBgGuides — vertical architectural guide columns with optional traveling beam highlights.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultStripeBgGuides({
  columnCount = 4,
  animated = true,
  animationDuration = 6,
  className = '',
  children,
}) {
  const reduced = useReducedMotion();

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid"
        style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: columnCount }, (_, i) => (
          <div key={i} className="relative h-full border-r border-[var(--border)] last:border-r-0">
            {animated && !reduced && i % 2 === 0 && (
              <motion.div
                className="absolute right-[-1px] h-16 w-[2px] rounded-full bg-[var(--component-accent,#007AFF)] opacity-70"
                initial={{ y: '-20%' }}
                animate={{ y: '420%' }}
                transition={{
                  duration: animationDuration,
                  repeat: Infinity,
                  repeatDelay: i * 0.9,
                  ease: 'linear',
                }}
              />
            )}
          </div>
        ))}
      </div>
      {children ? <div className="relative z-10 h-full w-full">{children}</div> : null}
    </div>
  );
}
