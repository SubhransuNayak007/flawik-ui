import React, { useEffect } from 'react';
import { motion, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * AnimatedNumber — spring-interpolated tabular numeric counter.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function AnimatedNumber({ value = 0, prefix = '', suffix = '', className = '' }) {
  const reduceMotion = useReducedMotion();
  const spring = useSpring(value, { bounce: 0, duration: reduceMotion ? 0 : 700 });
  const display = useTransform(spring, (current) => `${prefix}${Math.round(current).toLocaleString()}${suffix}`);

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return (
    <motion.span className={`tabular-nums ${className}`}>
      {display}
    </motion.span>
  );
}
