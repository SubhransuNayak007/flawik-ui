import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Ac3dPin — Interactive perspective card that tilts flat on hover/focus
 * and raises a vertical tether pin with a floating label pill above it.
 */
export default function Ac3dPin({
  title = 'flawik.dev/cats/mochi',
  href = '#mochi-pin',
  children,
  className = '',
}) {
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  const cardTransform = hovered && !reduceMotion
    ? 'rotateX(36deg) scale(0.92)'
    : 'rotateX(0deg) scale(1)';

  return (
    <a
      href={href}
      onClick={(e) => {
        if (href.startsWith('#')) e.preventDefault();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`group relative block cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
      style={{ perspective: '1000px' }}
    >
      {/* Perspective card plane */}
      <div
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-md transition-transform duration-500 ease-out"
        style={{
          transform: cardTransform,
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </div>

      {/* Floating tether pin */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: hovered ? 1 : 0,
          y: hovered ? 0 : 12,
        }}
        transition={reduceMotion ? { duration: 0.01 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 -top-6 flex flex-col items-center"
      >
        <div className="relative flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] px-3.5 py-1 text-xs font-semibold text-[var(--text-primary)] shadow-lg">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--component-accent,#007aff)]" />
          <span>{title}</span>
        </div>

        {/* Vertical tether stem */}
        <div className="h-14 w-px bg-gradient-to-b from-[var(--component-accent,#007aff)] to-transparent" />

        {/* Surface anchor ring */}
        <div className="relative -mt-1 flex items-center justify-center">
          <span className="h-2 w-2 rounded-full bg-[var(--component-accent,#007aff)]" />
          {!reduceMotion && hovered && (
            <motion.span
              animate={{ scale: [1, 2.6], opacity: [0.55, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
              className="absolute h-3 w-3 rounded-full border border-[var(--component-accent,#007aff)]"
            />
          )}
        </div>
      </motion.div>
    </a>
  );
}
