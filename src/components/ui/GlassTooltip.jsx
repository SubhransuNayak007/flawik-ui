import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * GlassTooltip — directional liquid glass tooltip triggered smoothly by
 * hover or keyboard focus.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassTooltip({ label, children, side = 'top', className = '' }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const pos = {
    top: 'bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2',
    bottom: 'top-[calc(100%+10px)] left-1/2 -translate-x-1/2',
  };

  return (
    <span
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      <AnimatePresence>
        {open && (
          <motion.span
            role="tooltip"
            initial={reduceMotion ? false : { opacity: 0, y: side === 'top' ? 6 : -6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: side === 'top' ? 4 : -4, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 460, damping: 30 }}
            className={`pointer-events-none absolute z-30 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_28px_-12px_rgba(0,0,0,0.45)] ${pos[side] || pos.top}`}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
