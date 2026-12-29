import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Group of cards sharing a smooth radial pointer spotlight and glowing rim.
 * Uses Flawik monochrome tokens + --component-accent for the subtle rim sheen.
 */
export function SpotlightCard({ children, className = '' }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.2)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, color-mix(in srgb, var(--component-accent, #007aff) 14%, transparent), transparent 70%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
        style={{
          opacity: pos.active ? 1 : 0,
          boxShadow: 'inset 0 0 0 1px color-mix(in srgb, var(--component-accent, #007aff) 35%, transparent)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

export default SpotlightCard;
