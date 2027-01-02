import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'per-word-crossfade',
  target: 'per-word',
  enter: {
    durationMs: 700,
    staggerMs: 70,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    from: { opacity: 0, yPx: 8 },
    to: { opacity: 1, yPx: 0 },
  },
  exit: {
    durationMs: 500,
    staggerMs: 40,
    easing: 'cubic-bezier(0.7, 0, 0.84, 0)',
    from: { opacity: 1, yPx: 0 },
    to: { opacity: 0, yPx: -6 },
  },
  swap: { mode: 'sequential', microDelayMs: 70 },
};

const DEFAULT_SAMPLES = [
  'A phrase, then another.',
  'Words trade places.',
  'Calm replacements.',
];

/**
 * AnimataPerWordCrossfade — sequential per-word lift and fade between phrases.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataPerWordCrossfade({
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
