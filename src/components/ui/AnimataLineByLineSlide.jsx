import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'line-by-line-slide',
  target: 'per-line',
  enter: {
    durationMs: 900,
    staggerMs: 120,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    from: { opacity: 0, xPx: -48 },
    to: { opacity: 1, xPx: 0 },
  },
  exit: {
    durationMs: 600,
    staggerMs: 80,
    easing: 'cubic-bezier(0.64, 0, 0.78, 0)',
    from: { opacity: 1, xPx: 0 },
    to: { opacity: 0, xPx: 48 },
  },
  swap: { mode: 'crossfade', overlapMs: 0, microDelayMs: 20 },
};

const DEFAULT_SAMPLES = [
  'Each line\nslides in turn.',
  'Top arrives,\nthen the next.',
  'Reads top down,\nleft to right.',
];

/**
 * AnimataLineByLineSlide — multi-line staggered horizontal slide-in and slide-out transition.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataLineByLineSlide({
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
