import React from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * TiltPanel — tactile 3D perspective surface reacting smoothly to pointer position.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function TiltPanel({ children, rotationFactor = 10, className = '' }) {
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [rotationFactor, -rotationFactor]), { stiffness: 260, damping: 24 });
  const ry = useSpring(useTransform(px, [0, 1], [-rotationFactor, rotationFactor]), { stiffness: 260, damping: 24 });

  const handleMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: '900px' }}>
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={reduceMotion ? undefined : { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
