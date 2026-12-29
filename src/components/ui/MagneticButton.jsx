import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Tactile button that magnetically pulls toward the pointer with spring physics.
 */
export default function MagneticButton({ children, strength = 0.28, onClick, className = '' }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 280, damping: 20, mass: 0.5 });

  const handleMove = (e) => {
    if (reduceMotion) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={reduceMotion ? undefined : { x: sx, y: sy }}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--accent)] px-7 py-3.5 text-[14px] font-semibold tracking-[-0.01em] text-[var(--accent-contrast)] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
    >
      {children}
    </motion.button>
  );
}
