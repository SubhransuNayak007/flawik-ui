import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataGaugeChart — semicircular SVG speedometer gauge with animated arc
 * stroke progress, spring needle pivot, and interactive value slider.
 * Inspired by codse/animata (MIT).
 */
export default function AnimataGaugeChart({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [val, setVal] = useState(74);
  const R = 74;
  const semiLen = Math.PI * R;
  const dashOffset = semiLen * (1 - val / 100);
  const rad = ((180 - (val / 100) * 180) * Math.PI) / 180;
  const nx = 100 + Math.cos(rad) * 56;
  const ny = 100 - Math.sin(rad) * 56;

  return (
    <div className={`w-full max-w-[360px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="relative mx-auto flex w-[210px] flex-col items-center">
        <svg viewBox="0 0 200 116" className="w-full" role="img" aria-label={`Gauge chart at ${val}%`}>
          <path
            d="M 26 100 A 74 74 0 0 1 174 100"
            fill="none"
            stroke="var(--sunken)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <motion.path
            d="M 26 100 A 74 74 0 0 1 174 100"
            fill="none"
            stroke="#007AFF"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={semiLen}
            initial={{ strokeDashoffset: dashOffset }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 24 }}
          />
          <line x1="100" y1="100" x2={nx.toFixed(1)} y2={ny.toFixed(1)} stroke="var(--text-primary)" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="100" cy="100" r="7" fill="var(--text-primary)" />
          <circle cx="100" cy="100" r="3" fill="var(--surface)" />
        </svg>
        <p className="mt-1 font-mono text-[26px] font-semibold leading-none tabular-nums text-[var(--text-primary)]">{val}%</p>
        <p className="mt-1 text-[11px] text-[var(--text-secondary)]">Purr intensity</p>
      </div>

      <label htmlFor="animata-gauge-val" className="mt-4 flex items-center gap-3">
        <span className="text-[12px] text-[var(--text-secondary)]">Value</span>
        <input
          id="animata-gauge-val"
          type="range"
          min={0}
          max={100}
          value={val}
          onChange={(e) => setVal(Number(e.target.value))}
          className={`h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent)] ${FOCUS}`}
        />
      </label>
    </div>
  );
}
