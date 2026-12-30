import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimatedCircularProgress — clean SVG radial progress gauge driven by spring strokeDashoffset.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function AnimatedCircularProgress({ value = 68, size = 132, stroke = 10, className = '' }) {
  const reduceMotion = useReducedMotion();
  const clamped = Math.max(0, Math.min(100, value));
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (clamped / 100) * circ;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border)" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--component-accent)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          animate={{ strokeDashoffset: offset }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 24 }}
        />
      </svg>
      <span className="absolute text-[24px] font-semibold tabular-nums text-[var(--text-primary)]">{clamped}%</span>
    </div>
  );
}
