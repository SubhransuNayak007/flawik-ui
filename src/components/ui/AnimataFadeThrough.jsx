import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'fade-through',
  target: 'whole',
  enter: {
    durationMs: 420,
    staggerMs: 0,
    easing: 'cubic-bezier(0.2, 0, 0, 1)',
    from: { opacity: 0, yPx: 6, scale: 0.99, blurPx: 2 },
    to: { opacity: 1, yPx: 0, scale: 1, blurPx: 0 },
  },
  exit: {
    durationMs: 260,
    staggerMs: 0,
    easing: 'cubic-bezier(0.4, 0, 1, 1)',
    from: { opacity: 1, yPx: 0, scale: 1, blurPx: 0 },
    to: { opacity: 0, yPx: -4, scale: 1, blurPx: 0 },
  },
  swap: { mode: 'sequential', microDelayMs: 60 },
};

const DEFAULT_SAMPLES = [
  'Old fades, new arrives.',
  'A clean swap of copy.',
  'Replaces without seams.',
];

/**
 * AnimataFadeThrough — whole-phrase subtle scale and blur fade-through transition.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFadeThrough({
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
