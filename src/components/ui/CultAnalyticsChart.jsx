import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SERIES = {
  '7d': [32, 48, 44, 65, 58, 76, 88],
  '30d': [40, 42, 55, 51, 68, 72, 94],
};
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/**
 * CultAnalyticsChart — interactive bar/trend analytics card with
 * timeframe switcher and clickable point inspector.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultAnalyticsChart({ className = '' }) {
  const [range, setRange] = useState('7d');
  const [active, setActive] = useState(6);
  const data = SERIES[range];
  const peak = Math.max(...data);

  return (
    <div className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11.5px] font-semibold text-[var(--text-secondary)]">Reading sessions</p>
          <p className="mt-0.5 text-[24px] font-semibold tabular-nums text-[var(--text-primary)]">{data[active]}</p>
        </div>
        <div className="flex rounded-full border border-[var(--border)] bg-[var(--sunken)] p-0.5">
          {Object.keys(SERIES).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={range === k}
              onClick={() => setRange(k)}
              className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                range === k ? 'bg-[var(--surface)] text-[var(--component-accent,#007aff)] shadow-xs' : 'text-[var(--text-secondary)]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex h-28 items-end gap-2">
        {data.map((val, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`${DAYS[i]}: ${val}`}
            className="flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] rounded-lg"
          >
            <motion.span
              initial={false}
              animate={{ scaleY: val / peak }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className={`block w-full origin-bottom rounded-lg ${
                active === i ? 'bg-[var(--component-accent-fill,#0071eb)]' : 'bg-[var(--sunken)]'
              }`}
              style={{ height: '100%' }}
            />
            <span className={`text-[10.5px] font-semibold ${active === i ? 'text-[var(--text-primary)]' : 'text-[var(--text-subtle)]'}`}>
              {DAYS[i]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
