import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'short-slide-right',
  target: 'per-word',
  enter: {
    durationMs: 520,
    staggerMs: 92,
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    from: { opacity: 1, xPx: -24, blurPx: 1.2 },
    to: { opacity: 1, xPx: 0, blurPx: 0 },
  },
  exit: {
    durationMs: 320,
    staggerMs: 0,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    from: { opacity: 1, xPx: 0, blurPx: 0 },
    to: { opacity: 0, xPx: 12, blurPx: 1 },
  },
  swap: { mode: 'sequential', overlapMs: 0, microDelayMs: 70 },
  customRenderer: 'shared-slide-opacity-stage',
  build: { wordOpacityDurationMs: 210, wordOpacityFrom: 0, wordOpacityTo: 1 },
};

const DEFAULT_SAMPLES = [
  'Slides in as one piece.',
  'Reveals together, in turn.',
  'One motion, three words.',
];

/**
 * AnimataShortSlideRight — shared horizontal slide with staggered per-word opacity reveal.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataShortSlideRight({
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
