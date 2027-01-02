import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const cn = (...args) => args.filter(Boolean).join(' ');
const FAST_SPRING = { type: 'spring', stiffness: 520, damping: 36 };
const SNAP = { duration: 0 };

/**
 * SmoothFluidHoverHighlight — floating background highlight that springs
 * smoothly between hovered or focused list items.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFluidHoverHighlight({
  rect = null,
  session = 0,
  from = null,
  className = '',
  transition,
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const activeTransition =
    transition === false || reduceMotion
      ? { ...SNAP, opacity: { duration: 0.08 } }
      : { ...(transition ?? FAST_SPRING), opacity: { duration: 0.08 } };

  const initialRect = from ?? rect;

  return (
    <AnimatePresence>
      {rect ? (
        <motion.div
          key={session}
          animate={{ opacity: 1, x: rect.left, y: rect.top }}
          className={cn(
            'pointer-events-none absolute top-0 left-0 rounded-lg bg-[var(--sunken)]',
            className,
          )}
          data-slot="fluid-hover-highlight"
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          initial={{ opacity: 0, x: initialRect.left, y: initialRect.top }}
          style={{ width: rect.width, height: rect.height }}
          transition={activeTransition}
        />
      ) : null}
    </AnimatePresence>
  );
}
