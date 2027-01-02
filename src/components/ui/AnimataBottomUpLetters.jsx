import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'bottom-up-letters',
  target: 'per-character',
  enter: {
    durationMs: 400,
    staggerMs: 88,
    easing: 'cubic-bezier(0.18, 1, 0.32, 1)',
    from: { opacity: 0, yPx: 46 },
    to: { opacity: 1, yPx: 0 },
  },
  exit: {
    durationMs: 280,
    staggerMs: 28,
    easing: 'cubic-bezier(0.7, 0, 0.84, 0)',
    from: { opacity: 1, yPx: 0 },
    to: { opacity: 0, yPx: -14 },
  },
  swap: { mode: 'sequential', overlapMs: 0, microDelayMs: 35 },
};

const DEFAULT_SAMPLES = ['Climb', 'Lift', 'Stack'];

/**
 * AnimataBottomUpLetters — per-character upward rise entrance and staggered exit.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataBottomUpLetters({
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
