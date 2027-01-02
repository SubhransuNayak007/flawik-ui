import React, { useEffect, useRef } from 'react';
import {
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

export const Formatter = {
  number: (value) => Intl.NumberFormat('en-US').format(+value.toFixed(0)),
  currency: (value) =>
    Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(+value.toFixed(0)),
};

/**
 * AnimataCounter — spring-interpolated numeric counter triggered when entering the viewport.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCounter({
  format = Formatter.number,
  targetValue = 1280,
  direction = 'up',
  delay = 0,
  className = '',
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isGoingUp = direction === 'up';
  const motionValue = useMotionValue(reduceMotion ? (isGoingUp ? targetValue : 0) : isGoingUp ? 0 : targetValue);

  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 80,
  });
  const isInView = useInView(ref, { margin: '0px', once: true });

  useEffect(() => {
    if (!isInView) return undefined;
    if (reduceMotion) {
      motionValue.set(isGoingUp ? targetValue : 0);
      return undefined;
    }

    const timer = setTimeout(() => {
      motionValue.set(isGoingUp ? targetValue : 0);
    }, delay);

    return () => clearTimeout(timer);
  }, [isInView, delay, isGoingUp, targetValue, motionValue, reduceMotion]);

  useMotionValueEvent(springValue, 'change', (value) => {
    if (ref.current) {
      ref.current.textContent = format ? format(value) : String(value);
    }
  });

  const initialDisplay = format
    ? format(reduceMotion ? (isGoingUp ? targetValue : 0) : isGoingUp ? 0 : targetValue)
    : String(isGoingUp ? 0 : targetValue);

  return (
    <span ref={ref} className={cn('text-4xl font-semibold tabular-nums text-[var(--text-primary)]', className)}>
      {initialDisplay}
    </span>
  );
}
