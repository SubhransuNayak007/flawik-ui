import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'blur-out-up',
  target: 'per-word',
  enter: {
    durationMs: 560,
    staggerMs: 28,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    from: { opacity: 0, yPx: 10, blurPx: 6 },
    to: { opacity: 1, yPx: 0, blurPx: 0 },
  },
  exit: {
    durationMs: 480,
    staggerMs: 24,
    easing: 'cubic-bezier(0.64, 0, 0.78, 0)',
    from: { opacity: 1, yPx: 0, blurPx: 0 },
    to: { opacity: 0, yPx: -14, blurPx: 8 },
  },
  swap: { mode: 'sequential', microDelayMs: 35 },
};

const DEFAULT_SAMPLES = [
  'Lands clean, leaves airy.',
  'Drifts up on the way out.',
  'Light type, lighter exit.',
];

/**
 * AnimataBlurOutUp — per-word blur-and-lift entrance with an airy upward blur exit.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataBlurOutUp({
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
