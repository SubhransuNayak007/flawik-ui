import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'shared-axis-y',
  target: 'per-word',
  enter: {
    durationMs: 180,
    staggerMs: 78,
    easing: 'steps(1, jump-start)',
    from: { opacity: 0, yPx: 0, scale: 1 },
    to: { opacity: 1, yPx: 0, scale: 1 },
  },
  exit: {
    durationMs: 140,
    staggerMs: 78,
    easing: 'steps(1, jump-start)',
    from: { opacity: 1, yPx: 0, scale: 1 },
    to: { opacity: 0, yPx: 0, scale: 1 },
  },
  swap: { mode: 'crossfade', overlapMs: 0, microDelayMs: 28 },
};

const DEFAULT_SAMPLES = [
  'Step swaps on the y-axis.',
  'No easing, just rhythm.',
  'Editorial pacing.',
];

/**
 * AnimataSharedAxisY — crisp stepped per-word reveal with editorial rhythm.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSharedAxisY({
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
