import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SIZES = {
  sm: { ring: 32, stroke: 3, title: 'text-[13px]', sub: 'text-[11px]' },
  md: { ring: 42, stroke: 3.5, title: 'text-[14px]', sub: 'text-[12px]' },
  lg: { ring: 54, stroke: 4, title: 'text-[16px]', sub: 'text-[13px]' },
};

/**
 * KokonutLoader — clean monochrome spinner with status title and subtitle.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutLoader({
  title = 'Indexing cat archive...',
  subtitle = 'Sorting folios by sunlit window preference',
  size = 'md',
  className = '',
  ...props
}) {
  const s = SIZES[size] || SIZES.md;
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 text-center ${className}`}
      {...props}
    >
      <div className="relative flex items-center justify-center" style={{ width: s.ring, height: s.ring }}>
        <svg width={s.ring} height={s.ring} viewBox="0 0 44 44" aria-hidden="true">
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="var(--border)"
            strokeWidth={s.stroke}
          />
        </svg>
        <motion.svg
          width={s.ring}
          height={s.ring}
          viewBox="0 0 44 44"
          className="absolute inset-0"
          aria-hidden="true"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="var(--component-accent, #007aff)"
            strokeWidth={s.stroke}
            strokeLinecap="round"
            strokeDasharray="36 80"
          />
        </motion.svg>
      </div>
      <div>
        <div className={`font-semibold text-[var(--text-primary)] ${s.title}`}>{title}</div>
        {subtitle && <div className={`mt-0.5 text-[var(--text-secondary)] ${s.sub}`}>{subtitle}</div>}
      </div>
    </div>
  );
}
