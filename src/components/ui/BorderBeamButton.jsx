import React from 'react';
import { motion } from 'framer-motion';

/**
 * Monochrome button ringed by a crisp continuously orbiting blue accent beam.
 */
export default function BorderBeamButton({ children = 'Explore Flawik', onClick, className = '' }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={`fw-bb-wrap relative inline-flex cursor-pointer overflow-hidden rounded-full p-[1.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
    >
      <style>{css}</style>
      <span aria-hidden="true" className="fw-bb-ring pointer-events-none absolute -inset-[120%]" />
      <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-6 py-2.5 text-[14px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
        {children}
      </span>
    </motion.button>
  );
}

const css = `
@keyframes fw-bb-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.fw-bb-wrap {
  background: var(--border);
  box-shadow: 0 8px 22px -14px rgba(0, 0, 0, 0.25);
}
.fw-bb-ring {
  background: conic-gradient(from 0deg, transparent 0deg, transparent 275deg, var(--component-accent, #007aff) 330deg, transparent 360deg);
  animation: fw-bb-spin 3.2s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .fw-bb-ring { animation: none; opacity: 0.3; }
}
`;
