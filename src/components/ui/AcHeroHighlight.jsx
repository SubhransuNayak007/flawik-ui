import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AcHeroHighlight — Dot-grid surface with an animated blue highlighter sweep
 * expanding smoothly across an emphasized phrase using transform: scaleX.
 */
export function AcHighlight({ children, className = '' }) {
  const reduceMotion = useReducedMotion();

  return (
    <span className={`relative inline-block px-1.5 py-0.5 ${className}`}>
      <motion.span
        aria-hidden="true"
        initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="absolute inset-0 origin-left rounded-md bg-[var(--component-accent,#007aff)]/18"
      />
      <span className="relative z-10 font-semibold text-[var(--text-primary)]">
        {children}
      </span>
    </span>
  );
}

export default function AcHeroHighlight({
  children,
  className = '',
}) {
  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(var(--border-strong) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      <div className="relative z-10 max-w-lg text-center">{children}</div>
    </div>
  );
}
