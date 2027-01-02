import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function FancyUnderlineToBackground({
  children,
  as: Component = 'span',
  className = '',
  transition = { type: 'spring', damping: 30, stiffness: 300 },
  underlineScale = 0.1,
  targetTextColor = 'var(--text-inverse, #ffffff)',
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const activeTransition = prefersReducedMotion ? { duration: 0 } : transition;

  return (
    <motion.span
      initial="initial"
      whileHover="target"
      className={`relative inline-block cursor-pointer px-1 ${className}`}
      {...props}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-current"
        style={{ transformOrigin: 'bottom' }}
        variants={{
          initial: { scaleY: underlineScale },
          target: { scaleY: 1, transition: activeTransition },
        }}
      />
      <motion.span
        className="relative"
        variants={{
          initial: { color: 'currentColor' },
          target: { color: targetTextColor, transition: activeTransition },
        }}
      >
        <Component>{children}</Component>
      </motion.span>
    </motion.span>
  );
}
