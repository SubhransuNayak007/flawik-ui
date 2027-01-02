import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_GRADIENTS = [
  {
    centerX: 25,
    centerY: 30,
    stops: [
      { color: 'rgba(0, 122, 255, 0.22)', position: 0 },
      { color: 'rgba(245, 245, 245, 0.0)', position: 65 },
    ],
  },
  {
    centerX: 75,
    centerY: 65,
    stops: [
      { color: 'rgba(0, 122, 255, 0.16)', position: 0 },
      { color: 'rgba(229, 229, 229, 0.0)', position: 70 },
    ],
  },
];

/**
 * CultBgAnimatedGradient — smooth radial gradient drift across monochrome + blue stops.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultBgAnimatedGradient({
  gradients = DEFAULT_GRADIENTS,
  animationDuration = 8,
  className = '',
  children,
}) {
  const reduced = useReducedMotion();

  const frames = gradients.map(
    (g) =>
      `radial-gradient(circle at ${g.centerX}% ${g.centerY}%, ${g.stops
        .map((s) => `${s.color} ${s.position}%`)
        .join(', ')})`
  );

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        initial={{ background: frames[0] }}
        animate={reduced ? { background: frames[0] } : { background: frames }}
        transition={
          reduced
            ? undefined
            : {
                duration: animationDuration,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'linear',
              }
        }
      />
      {children ? <div className="relative z-10 h-full w-full">{children}</div> : null}
    </div>
  );
}
