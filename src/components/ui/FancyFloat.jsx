import React, { useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'framer-motion';

export default function FancyFloat({
  children,
  speed = 0.5,
  amplitude = [8, 16, 12],
  rotationRange = [6, 8, 4],
  timeOffset = 0,
  className = '',
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const z = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const rotateZ = useMotionValue(0);
  const time = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  useAnimationFrame(() => {
    if (prefersReducedMotion) return;
    time.current += speed * 0.02;
    x.set(Math.sin(time.current * 0.7 + timeOffset) * amplitude[0]);
    y.set(Math.sin(time.current * 0.6 + timeOffset) * amplitude[1]);
    z.set(Math.sin(time.current * 0.5 + timeOffset) * amplitude[2]);
    rotateX.set(Math.sin(time.current * 0.5 + timeOffset) * rotationRange[0]);
    rotateY.set(Math.sin(time.current * 0.4 + timeOffset) * rotationRange[1]);
    rotateZ.set(Math.sin(time.current * 0.3 + timeOffset) * rotationRange[2]);
  });

  return (
    <motion.div
      style={{
        x,
        y,
        z,
        rotateX,
        rotateY,
        rotateZ,
        transformStyle: 'preserve-3d',
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
