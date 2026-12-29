import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * MagneticWrap — gently pulls any child control toward the pointer inside its bounds.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function MagneticWrap({ children, intensity = 0.28, className = '' }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 20, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 320, damping: 20, mass: 0.35 });

  const handleMove = (e) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - (rect.left + rect.width / 2)) * intensity);
    rawY.set((e.clientY - (rect.top + rect.height / 2)) * intensity);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
