import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function PulseProgressRing() {
  const [pct, setPct] = useState(72);
  const r = 38;
  const c = 2 * Math.PI * r;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg viewBox="0 0 92 92" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="46" cy="46" r={r} fill="none" stroke="var(--sunken)" strokeWidth="6" />
          <motion.circle
            cx="46"
            cy="46"
            r={r}
            fill="none"
            stroke="var(--component-accent, #007aff)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            animate={{ strokeDashoffset: c * (1 - pct / 100) }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          />
        </svg>
        <span className="absolute text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {pct}%
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pct}
        onChange={(e) => setPct(Number(e.target.value))}
        aria-label="Adjust progress percentage"
        className="h-1.5 w-44 cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent,#007aff)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      />
    </div>
  );
}
