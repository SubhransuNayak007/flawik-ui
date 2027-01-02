import React from 'react';
import { useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const SIZES = {
  sm: 5,
  md: 10,
  lg: 20,
};

/**
 * AnimataAnimatedBorderTrail — rotating conic-gradient border trail around a card surface.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataAnimatedBorderTrail({
  children,
  className = '',
  duration = '10s',
  trailColor = 'var(--component-accent)',
  trailSize = 'md',
  contentClassName = '',
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      {...props}
      className={cn(
        'relative h-fit w-fit overflow-hidden rounded-xl bg-[var(--border)] p-px',
        className,
      )}
    >
      <style>{`
        @property --border-trail-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes animata-border-trail {
          0% { --border-trail-angle: 0deg; }
          100% { --border-trail-angle: 360deg; }
        }
      `}</style>
      <div
        className="absolute inset-0 h-full w-full"
        style={{
          animation: reduceMotion ? 'none' : `animata-border-trail ${duration ?? '10s'} linear infinite`,
          background: `conic-gradient(from var(--border-trail-angle) at 50% 50%, transparent ${100 - (SIZES[trailSize] ?? SIZES.md)}%, ${trailColor})`,
        }}
      />
      <div
        className={cn(
          'relative h-full w-full overflow-hidden rounded-xl bg-[var(--surface)] text-[var(--text-primary)]',
          contentClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
