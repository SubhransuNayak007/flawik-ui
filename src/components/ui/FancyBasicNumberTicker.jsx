import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

const FancyBasicNumberTicker = forwardRef(function FancyBasicNumberTicker(
  {
    from = 0,
    target = 100,
    transition = { duration: 2.2, type: 'tween', ease: 'easeInOut' },
    className = '',
    onStart,
    onComplete,
    autoStart = true,
    ...props
  },
  ref
) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const controlsRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const startAnimation = useCallback(() => {
    controlsRef.current?.stop();
    onStart?.();
    if (prefersReducedMotion) {
      count.set(target);
      onComplete?.();
      return;
    }
    count.set(from);
    controlsRef.current = animate(count, target, {
      ...transition,
      onComplete: () => onComplete?.(),
    });
  }, [count, from, target, transition, onStart, onComplete, prefersReducedMotion]);

  useImperativeHandle(ref, () => ({ startAnimation }), [startAnimation]);

  useEffect(() => {
    if (autoStart) startAnimation();
    return () => controlsRef.current?.stop();
  }, [autoStart, startAnimation]);

  return (
    <motion.span className={`tabular-nums ${className}`} {...props}>
      {rounded}
    </motion.span>
  );
});

export default FancyBasicNumberTicker;
