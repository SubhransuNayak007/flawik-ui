import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbStarBorder({
  children = 'Adopt a component',
  onClick,
  className = '',
}) {
  const reduced = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-2xl p-[1.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
    >
      <motion.span
        aria-hidden="true"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={reduced ? undefined : { duration: 4.5, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-[120%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_280deg,var(--component-accent,#007aff)_330deg,transparent_360deg)]"
      />
      <span className="relative z-10 inline-flex items-center gap-2 rounded-[14.5px] bg-[var(--surface)] px-5 py-2.5 text-[14px] font-semibold text-[var(--text-primary)]">
        {children}
      </span>
    </button>
  );
}
