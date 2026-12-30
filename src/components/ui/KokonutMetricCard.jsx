import React, { useState } from 'react';

const DATA = {
  '7D': { val: '3,644', delta: '+14.2%', pts: [18, 22, 19, 28, 25, 34, 38] },
  '30D': { val: '14,820', delta: '+26.8%', pts: [12, 16, 14, 21, 24, 30, 36] },
};

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutMetricCard — compact KPI metric card pairing tabular figures,
 * sparkline SVG polyline, and range switcher.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutMetricCard({ className = '' }) {
  const [range, setRange] = useState('7D');
  const d = DATA[range];
  const min = Math.min(...d.pts);
  const max = Math.max(...d.pts);
  const line = d.pts
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${((i / (d.pts.length - 1)) * 160).toFixed(1)} ${(42 - ((v - min) / (max - min)) * 32).toFixed(1)}`)
    .join(' ');

  return (
    <div className={`w-full max-w-[320px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-semibold text-[var(--text-secondary)]">Catalog reads</span>
        <div className="flex gap-1 rounded-lg bg-[var(--sunken)] p-0.5">
          {Object.keys(DATA).map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={range === r}
              onClick={() => setRange(r)}
              className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                range === r ? 'bg-[var(--surface)] text-[var(--component-accent)]' : 'text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-[28px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[var(--text-primary)]">{d.val}</span>
        <span className="rounded-full bg-[var(--component-accent)]/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--component-accent)]">
          {d.delta}
        </span>
      </div>

      <svg viewBox="0 0 160 46" className="mt-3 h-12 w-full" aria-hidden="true">
        <path d={line} fill="none" stroke="#007AFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
