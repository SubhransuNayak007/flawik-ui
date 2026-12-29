import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Animated curved SVG beam traveling between two coordinates inside a relative stage.
 */
export default function AnimatedBeam({
  from,
  to,
  curvature = 0,
  duration = 2.6,
  delay = 0,
  reverse = false,
  className = '',
}) {
  const gradId = `fw-beam-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const reduceMotion = useReducedMotion();
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2 + curvature;
  const d = `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`;

  const x1 = reverse ? [440, -100] : [-100, 440];
  const x2 = reverse ? [540, 0] : [0, 540];

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className}`}
      viewBox="0 0 420 220"
      preserveAspectRatio="none"
    >
      <defs>
        <motion.linearGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          y1={0}
          y2={0}
          initial={reduceMotion ? { x1: 120, x2: 300 } : { x1: x1[0], x2: x2[0] }}
          animate={reduceMotion ? { x1: 120, x2: 300 } : { x1, x2 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration, delay, repeat: Infinity, ease: [0.22, 1, 0.36, 1], repeatDelay: 0.4 }
          }
        >
          <stop offset="0%" stopColor="var(--component-accent,#007aff)" stopOpacity="0" />
          <stop offset="40%" stopColor="var(--component-accent,#007aff)" stopOpacity="0.95" />
          <stop offset="65%" stopColor="var(--text-primary)" stopOpacity="0.85" />
          <stop offset="100%" stopColor="var(--component-accent,#007aff)" stopOpacity="0" />
        </motion.linearGradient>
      </defs>
      <path d={d} fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
      <path d={d} fill="none" stroke={`url(#${gradId})`} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
