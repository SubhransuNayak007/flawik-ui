import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * KokonutMarkerText — hand-drawn SVG marker annotation (highlight, underline, circle, box, strike) over inline text.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export function Mark({
  children,
  type = 'highlight',
  strokeWidth = 2,
  className = '',
}) {
  const reduceMotion = useReducedMotion();

  if (type === 'highlight') {
    return (
      <span className={`relative inline-block px-1 ${className}`}>
        <motion.span
          aria-hidden="true"
          initial={reduceMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          style={{ transformOrigin: 'left center' }}
          className="absolute inset-x-0 bottom-0.5 top-1 -z-10 rounded-sm bg-[var(--component-accent,#007aff)]/20"
        />
        {children}
      </span>
    );
  }

  const paths = {
    underline: 'M 2 18 Q 50 14 98 18',
    strike: 'M 2 11 Q 50 9 98 12',
    box: 'M 3 3 L 97 2 L 98 18 L 2 19 Z',
    circle: 'M 10 10 C 12 2, 88 2, 92 10 C 95 18, 10 19, 8 11',
  };

  return (
    <span className={`relative inline-block px-1 ${className}`}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 22"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <motion.path
          d={paths[type] || paths.underline}
          fill="none"
          stroke="var(--component-accent, #007aff)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          initial={reduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
        />
      </svg>
    </span>
  );
}

export default function KokonutMarkerText({ className = '' }) {
  return (
    <p className={`max-w-sm text-center text-[17px] leading-relaxed text-[var(--text-primary)] ${className}`}>
      Every <Mark type="highlight">sunny windowsill</Mark> in the library has a{' '}
      <Mark type="underline">reserved cushion</Mark> and a{' '}
      <Mark type="circle">quiet cat</Mark>.
    </p>
  );
}
