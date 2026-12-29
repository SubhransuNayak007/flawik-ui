import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * CustomCursor — pointer-following spring label badge inside a bounded preview area.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function CustomCursor({ label = 'Inspect', children, className = '' }) {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 450, damping: 34, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 450, damping: 34, mass: 0.4 });

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(e.clientX - rect.left + 12);
    rawY.set(e.clientY - rect.top + 12);
  };

  return (
    <div
      className={`relative cursor-none overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
      onPointerEnter={(e) => { onMove(e); setVisible(true); }}
      onPointerMove={onMove}
      onPointerLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <motion.div
          style={reduceMotion ? { left: 0, top: 0, x: rawX, y: rawY } : { left: 0, top: 0, x, y }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="pointer-events-none absolute z-20 rounded-full bg-[var(--component-accent-fill)] px-3 py-1 text-[12px] font-semibold text-white shadow-sm"
        >
          {label}
        </motion.div>
      )}
    </div>
  );
}
