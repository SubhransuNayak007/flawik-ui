import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const BARS = [0.35, 0.55, 0.45, 0.72, 0.62, 0.9, 0.78];

/**
 * CounterStatCard — compact KPI summary card pairing a tabular figure with animated bars.
 * Adapted from codse/animata (MIT).
 */
export default function CounterStatCard({ label = 'Weekly naps', value = '21', delta = '+3 vs last week' }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="w-full max-w-[290px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <p className="text-[12px] font-semibold text-[var(--text-secondary)]">{label}</p>
      <div className="mt-1 flex items-baseline justify-between">
        <span className="text-[34px] font-semibold tabular-nums text-[var(--text-primary)]">{value}</span>
        <span className="text-[12px] font-semibold text-[var(--component-accent)]">{delta}</span>
      </div>
      <div className="mt-4 flex h-12 items-end gap-1.5">
        {BARS.map((h, i) => (
          <motion.div
            key={i}
            initial={reduceMotion ? { scaleY: h } : { scaleY: 0.1 }}
            animate={{ scaleY: h }}
            transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className={`h-full flex-1 origin-bottom rounded-md ${i === 5 ? 'bg-[var(--component-accent)]' : 'bg-[var(--border-strong)]'}`}
          />
        ))}
      </div>
    </div>
  );
}
