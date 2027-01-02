import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AcBackgroundGradient — Conic/radial multi-layer blurred monochrome +
 * single blue halo breathing smoothly behind a raised card surface.
 */
export default function AcBackgroundGradient({
  children,
  animate = true,
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const shouldAnimate = animate && !reduceMotion;

  return (
    <div className={`relative p-[2px] rounded-2xl ${className}`}>
      <motion.div
        aria-hidden="true"
        animate={
          shouldAnimate
            ? {
                opacity: [0.45, 0.8, 0.45],
                scale: [0.99, 1.02, 0.99],
              }
            : { opacity: 0.55, scale: 1 }
        }
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-1 rounded-3xl blur-xl"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, var(--component-accent,#007aff) 0%, transparent 55%), radial-gradient(circle at 80% 80%, var(--text-primary) 0%, transparent 60%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background:
            'linear-gradient(135deg, var(--component-accent,#007aff), var(--border-strong), var(--text-primary))',
          opacity: 0.45,
        }}
      />
      <div className="relative rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-5">
        {children}
      </div>
    </div>
  );
}
