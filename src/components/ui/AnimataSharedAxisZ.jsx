import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'shared-axis-z',
  target: 'whole',
  enter: {
    durationMs: 520,
    staggerMs: 0,
    easing: 'cubic-bezier(0.2, 0, 0, 1)',
    from: { opacity: 0, scale: 0.9, blurPx: 2 },
    to: { opacity: 1, scale: 1, blurPx: 0 },
  },
  exit: {
    durationMs: 360,
    staggerMs: 0,
    easing: 'cubic-bezier(0.4, 0, 1, 1)',
    from: { opacity: 1, scale: 1, blurPx: 0 },
    to: { opacity: 0, scale: 1.06, blurPx: 1 },
  },
  swap: { mode: 'sequential', microDelayMs: 20 },
};

const DEFAULT_SAMPLES = [
  'Recedes, then returns.',
  'Steps forward, then back.',
  'A subtle shift in depth.',
];

/**
 * AnimataSharedAxisZ — Z-axis depth zoom crossfade between phrases.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSharedAxisZ({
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
