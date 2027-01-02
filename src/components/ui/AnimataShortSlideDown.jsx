import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'short-slide-down',
  target: 'per-word',
  enter: {
    durationMs: 520,
    staggerMs: 0,
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    from: { opacity: 0, yPx: -24, blurPx: 2.4, scale: 0.992 },
    to: { opacity: 1, yPx: 0, blurPx: 0, scale: 1 },
  },
  exit: {
    durationMs: 320,
    staggerMs: 0,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    from: { opacity: 1, yPx: 0, blurPx: 0, scale: 1 },
    to: { opacity: 0, yPx: 10, blurPx: 1.2, scale: 1 },
  },
  swap: { mode: 'sequential', overlapMs: 0, microDelayMs: 70 },
  customRenderer: 'kinetic-top-build',
  build: {
    firstWordDurationMs: 360,
    pushDurationMs: 500,
    exitDurationMs: 320,
    holdMs: 1100,
    betweenPhrasesMs: 180,
    entryOffsetYPx: -28,
    lineGapPx: 12,
    firstWordYPx: -14,
    entryScale: 0.992,
    entryBlurPx: 2.4,
    reflowBlurPx: 0.7,
    exitYPx: 10,
    exitBlurPx: 1.2,
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    exitEasing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
};

const DEFAULT_PHRASES = [
  ['Lands', 'top', 'first'],
  ['Stacks', 'into', 'place'],
  ['Drops', 'line', 'gently'],
];

/**
 * AnimataShortSlideDown — stacked vertical phrase builder that drops each word into place from above.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataShortSlideDown({
  phrases,
  build,
  speed,
  holdMs,
  gapMs,
  yTravel,
  className = '',
}) {
  const spec = useMemo(
    () => ({
      ...BASE_SPEC,
      build: { ...BASE_SPEC.build, ...build },
    }),
    [build],
  );
  const effectivePhrases = useMemo(
    () => phrases ?? DEFAULT_PHRASES.map((p) => [...p]),
    [phrases],
  );

  return (
    <AnimataTextAnimator
      spec={spec}
      phrases={effectivePhrases}
      speed={speed}
      holdMs={holdMs}
      gapMs={gapMs}
      yTravel={yTravel}
      className={cnHeight(className)}
    />
  );
}

function cnHeight(c) {
  return c ? `min-h-36 ${c}` : 'min-h-36';
}
