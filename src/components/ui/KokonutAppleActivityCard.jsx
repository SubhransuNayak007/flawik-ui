import React, { useState } from 'react';
import { motion } from 'framer-motion';

const RINGS = [
  { label: 'Read', r: 44, val: 0.82, unit: '82m', stroke: 'var(--component-accent,#007aff)' },
  { label: 'Nap', r: 33, val: 0.68, unit: '4.2h', stroke: 'var(--text-primary)' },
  { label: 'Play', r: 22, val: 0.91, unit: '28m', stroke: 'var(--text-secondary)' },
];

/**
 * KokonutAppleActivityCard — concentric animated SVG activity rings
 * tracking monochrome and single-accent daily goals.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAppleActivityCard({ className = '' }) {
  const [boost, setBoost] = useState(0);
  const scale = boost ? 1 : 0.85;

  return (
    <div className={`flex w-full max-w-[330px] items-center gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}>
      <svg viewBox="0 0 100 100" className="h-28 w-28 shrink-0 -rotate-90" aria-hidden="true">
        {RINGS.map((ring) => {
          const c = 2 * Math.PI * ring.r;
          const pct = Math.min(1, ring.val * scale + (boost ? 0.08 : 0));
          return (
            <React.Fragment key={ring.label}>
              <circle cx="50" cy="50" r={ring.r} fill="none" stroke="var(--sunken)" strokeWidth="7" />
              <motion.circle
                cx="50"
                cy="50"
                r={ring.r}
                fill="none"
                stroke={ring.stroke}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={c}
                initial={false}
                animate={{ strokeDashoffset: c * (1 - pct) }}
                transition={{ type: 'spring', stiffness: 180, damping: 24 }}
              />
            </React.Fragment>
          );
        })}
      </svg>

      <div className="flex-1 space-y-2">
        {RINGS.map((ring) => (
          <div key={ring.label} className="flex items-baseline justify-between text-[12.5px]">
            <span className="font-semibold text-[var(--text-secondary)]">{ring.label}</span>
            <span className="font-semibold tabular-nums text-[var(--text-primary)]">{ring.unit}</span>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setBoost((v) => (v ? 0 : 1))}
          className="mt-1 w-full cursor-pointer rounded-full bg-[var(--sunken)] py-1.5 text-[11.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {boost ? 'Reset rings' : 'Close goals'}
        </button>
      </div>
    </div>
  );
}
