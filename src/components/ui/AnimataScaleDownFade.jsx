import React, { useMemo } from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

const BASE_SPEC = {
  id: 'scale-down-fade',
  target: 'whole',
  enter: {
    durationMs: 520,
    staggerMs: 0,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    from: { opacity: 0, yPx: 8, scale: 1.04 },
    to: { opacity: 1, yPx: 0, scale: 1 },
  },
  exit: {
    durationMs: 380,
    staggerMs: 0,
    easing: 'cubic-bezier(0.64, 0, 0.78, 0)',
    from: { opacity: 1, yPx: 0, scale: 1 },
    to: { opacity: 0, yPx: -8, scale: 0.94 },
  },
  swap: { mode: 'sequential', microDelayMs: 20 },
};

const DEFAULT_SAMPLES = [
  'Settles in, then bows out.',
  'A restrained sign-off.',
  'Closes without fanfare.',
];

/**
 * AnimataScaleDownFade — whole-line scale-down settle entrance and recede exit.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataScaleDownFade({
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
