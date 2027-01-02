import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'spring-scale-in',
  target: 'per-word',
  enter: {
    durationMs: 360,
    staggerMs: 95,
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    from: { opacity: 0, scale: 0.7 },
    to: { opacity: 1, scale: 1 },
  },
  exit: {
    durationMs: 200,
    staggerMs: 80,
    easing: 'cubic-bezier(0.7, 0, 0.84, 0)',
    from: { opacity: 1, scale: 1 },
    to: { opacity: 0, scale: 0.8 },
  },
  swap: { mode: 'crossfade', overlapMs: 0, microDelayMs: 35 },
};

const DEFAULT_SAMPLES = [
  'Lands with a small bounce.',
  'Settles after the spring.',
  'A gentle overshoot.',
];

/**
 * AnimataSpringScaleIn — per-word spring-overshoot scale-in transition.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSpringScaleIn({
  text,
  enter,
  exit,
  speed,
  holdMs,
  gapMs,
  yTravel,
  className = '',
}) {
  const spec = useMemo(
    () => ({
      ...BASE_SPEC,
      enter: {
        ...BASE_SPEC.enter,
        ...enter,
        from: { ...BASE_SPEC.enter.from, ...enter?.from },
        to: { ...BASE_SPEC.enter.to, ...enter?.to },
      },
      exit: {
        ...BASE_SPEC.exit,
        ...exit,
        from: { ...BASE_SPEC.exit.from, ...exit?.from },
        to: { ...BASE_SPEC.exit.to, ...exit?.to },
      },
    }),
    [enter, exit],
  );
  const samples = useMemo(() => {
    if (text == null) return [...DEFAULT_SAMPLES];
    return Array.isArray(text) ? text : [text];
  }, [text]);

  return (
    <AnimataTextAnimator
      spec={spec}
      samples={samples}
      speed={speed}
      holdMs={holdMs}
      gapMs={gapMs}
      yTravel={yTravel}
      className={className}
    />
  );
}
