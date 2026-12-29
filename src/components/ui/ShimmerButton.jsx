import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Primary action button with a continuous diagonal sheen sweep and crisp press feedback.
 */
export default function ShimmerButton({
  children = 'Copy component',
  tone = 'ink',
  onClick,
  className = '',
}) {
  const isBlue = tone === 'blue';
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={reduceMotion ? undefined : { y: -1 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 28 }}
      className={`fw-shimmer-btn relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-[14px] font-semibold tracking-[-0.01em] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
        isBlue
          ? 'bg-[var(--component-accent-fill)] text-[var(--neutral-0)] shadow-[0_8px_22px_-10px_rgba(0,122,255,0.65),inset_0_1px_0_rgba(255,255,255,0.3)]'
          : 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_8px_22px_-10px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.18)]'
      } ${className}`}
    >
      <style>{css}</style>
      <span aria-hidden="true" className="fw-shimmer-sweep pointer-events-none absolute inset-0" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

const css = `
@keyframes fw-shimmer-pass {
  0% { transform: translate3d(-120%, 0, 0) skewX(-18deg); }
  55%, 100% { transform: translate3d(220%, 0, 0) skewX(-18deg); }
}
.fw-shimmer-sweep {
  width: 55%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.28), transparent);
  animation: fw-shimmer-pass 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@media (prefers-reduced-motion: reduce) {
  .fw-shimmer-sweep { animation: none; opacity: 0; }
}
`;
