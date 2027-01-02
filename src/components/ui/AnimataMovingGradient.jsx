import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataMovingGradient — soft animated monochrome + accent gradient wash container.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataMovingGradient({
  children,
  className,
  animated = true,
  gradientClassName,
  ...props
}) {
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated && !prefersReduced;

  return (
    <div
      {...props}
      className={cn('relative overflow-hidden bg-[var(--surface)]', className)}
    >
      <motion.div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 h-full w-full opacity-20',
          gradientClassName,
        )}
        style={{
          backgroundImage:
            'linear-gradient(120deg, var(--sunken) 0%, var(--component-accent) 45%, var(--border-strong) 70%, var(--sunken) 100%)',
          backgroundSize: '300% 100%',
        }}
        animate={
          shouldAnimate
            ? { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }
            : undefined
        }
        transition={
          shouldAnimate
            ? { duration: 8, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
      />
      <div className="pointer-events-none absolute inset-0 z-0 backdrop-blur-[2px]" />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
