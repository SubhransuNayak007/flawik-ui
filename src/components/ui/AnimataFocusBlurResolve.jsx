import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'focus-blur-resolve',
  target: 'whole',
  enter: {
    durationMs: 760,
    staggerMs: 0,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    from: { opacity: 0, yPx: 14, blurPx: 14, scale: 1.01 },
    to: { opacity: 1, yPx: 0, blurPx: 0, scale: 1 },
  },
  exit: {
    durationMs: 520,
    staggerMs: 0,
    easing: 'cubic-bezier(0.64, 0, 0.78, 0)',
    from: { opacity: 1, yPx: 0, blurPx: 0, scale: 1 },
    to: { opacity: 0, yPx: -10, blurPx: 10, scale: 1 },
  },
  swap: { mode: 'sequential', microDelayMs: 35 },
};

const DEFAULT_SAMPLES = [
  'Pulls into focus.',
  'A camera-style resolve.',
  'Then a quiet defocus.',
];

/**
 * AnimataFocusBlurResolve — optical rack-focus blur resolve for headline copy.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFocusBlurResolve({
  text,
  enter,
  exit,
  speed,
  holdMs,
  gapMs,
  yTravel,
  className = '',
  stageClassName = '',
  titleClassName = '',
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
      stageClassName={stageClassName}
      titleClassName={titleClassName}
    />
  );
}
