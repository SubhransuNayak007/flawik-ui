import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'mask-reveal-up',
  target: 'per-line',
  enter: {
    durationMs: 760,
    staggerMs: 90,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    from: { opacity: 0, yPx: 30, blurPx: 6 },
    to: { opacity: 1, yPx: 0, blurPx: 0 },
  },
  exit: {
    durationMs: 520,
    staggerMs: 70,
    easing: 'cubic-bezier(0.64, 0, 0.78, 0)',
    from: { opacity: 1, yPx: 0, blurPx: 0 },
    to: { opacity: 0, yPx: -22, blurPx: 6 },
  },
  swap: { mode: 'sequential', microDelayMs: 35 },
};

const DEFAULT_SAMPLES = [
  'Two lines\nrise as one.',
  'A headline\nlifts into view.',
  'Clean reveal,\nclean exit.',
];

/**
 * AnimataMaskRevealUp — multi-line upward reveal with subtle blur de-focus on exit.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataMaskRevealUp({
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
