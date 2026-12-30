import React, { useState } from 'react';
import { motion } from 'framer-motion';

const R = 42;
const CIRC = 2 * Math.PI * R;

/**
 * MagicCircularProgress — animated SVG circular progress ring with
 * crisp stroke dasharray spring interpolation and preset buttons.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicCircularProgress({ className = '' }) {
  const [value, setValue] = useState(72);
  const offset = CIRC * (1 - value / 100);

  return (
    <div className={`flex flex-col items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-8 py-6 ${className}`}>
      <div className="relative h-32 w-32">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r={R} fill="none" stroke="var(--sunken)" strokeWidth="9" />
          <motion.circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            stroke="var(--component-accent,#007aff)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            initial={false}
            animate={{ strokeDashoffset: offset }}
            transition={{ type: 'spring', stiffness: 180, damping: 24 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[26px] font-semibold tabular-nums text-[var(--text-primary)]">{value}%</span>
          <span className="text-[11px] text-[var(--text-secondary)]">Sunlit</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {[15, 48, 72, 100].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setValue(v)}
            aria-pressed={value === v}
            className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              value === v ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {v}%
          </button>
        ))}
      </div>
    </div>
  );
}
