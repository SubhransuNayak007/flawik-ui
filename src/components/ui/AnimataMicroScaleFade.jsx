import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'micro-scale-fade',
  target: 'whole',
  enter: {
    durationMs: 600,
    staggerMs: 0,
    easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
    from: { opacity: 0, scale: 0.96 },
    to: { opacity: 1, scale: 1 },
  },
  exit: {
    durationMs: 400,
    staggerMs: 0,
    easing: 'cubic-bezier(0.7, 0, 0.84, 0)',
    from: { opacity: 1, scale: 1 },
    to: { opacity: 0, scale: 0.96 },
  },
  swap: { mode: 'crossfade', overlapMs: 0, microDelayMs: 20 },
};

const DEFAULT_SAMPLES = [
  'A whisper of motion.',
  'Barely a gesture.',
  'Subtle by design.',
];

/**
 * AnimataMicroScaleFade — restrained 4% scale and opacity crossfade for editorial headlines.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataMicroScaleFade({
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
