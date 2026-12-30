import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * CultMergingBubbles — SVG gooey metaball cluster where blue and neutral
 * bubbles merge organically on pointer hover or toggle.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultMergingBubbles({ className = '' }) {
  const filterId = useId().replace(/:/g, '');
  const [merged, setMerged] = useState(false);

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <button
        type="button"
        aria-pressed={merged}
        aria-label="Toggle merging bubbles"
        onClick={() => setMerged((v) => !v)}
        onMouseEnter={() => setMerged(true)}
        onMouseLeave={() => setMerged(false)}
        className="relative h-36 w-64 cursor-pointer rounded-2xl border border-[var(--border)] bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <svg viewBox="0 0 256 144" className="h-full w-full" aria-hidden="true">
          <defs>
            <filter id={filterId}>
              <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
              <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
            </filter>
          </defs>
          <g filter={`url(#${filterId})`}>
            <motion.circle
              cx="128"
              cy="72"
              r="28"
              fill="var(--component-accent,#007aff)"
              animate={{ cx: merged ? 128 : 88 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            />
            <motion.circle
              cx="128"
              cy="72"
              r="26"
              fill="var(--component-accent,#007aff)"
              animate={{ cx: merged ? 128 : 168 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            />
            <motion.circle
              cx="128"
              cy="72"
              r="18"
              fill="var(--component-accent,#007aff)"
              animate={{ cy: merged ? 72 : 44, r: merged ? 34 : 16 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            />
          </g>
        </svg>
      </button>
      <p className="text-[11.5px] text-[var(--text-secondary)]">Hover or click to merge droplets</p>
    </div>
  );
}
