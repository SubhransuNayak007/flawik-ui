import React, { useState } from 'react';

const SLICES = [
  { id: 'react', label: 'React UI', pct: 48, color: '#007AFF' },
  { id: 'icons', label: 'Animated icons', pct: 32, color: '#404040' },
  { id: 'styles', label: 'Site styles', pct: 20, color: '#A3A3A3' },
];

const R = 56;
const C = 2 * Math.PI * R;
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataDonutChart — crisp monochrome and blue SVG donut chart with hover
 * slice focus and live center percentage readout.
 * Inspired by codse/animata (MIT).
 */
export default function AnimataDonutChart({ className = '' }) {
  const [active, setActive] = useState(0);
  const cur = SLICES[active];

  const segments = SLICES.map((s, i) => {
    const startPct = SLICES.slice(0, i).reduce((acc, prev) => acc + prev.pct, 0);
    return {
      ...s,
      idx: i,
      dash: (s.pct / 100) * C,
      offset: -(startPct / 100) * C,
    };
  });

  return (
    <div className={`w-full max-w-[380px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-center gap-5">
        <div className="relative h-[144px] w-[144px] shrink-0">
          <svg viewBox="0 0 144 144" className="h-full w-full -rotate-90" role="img" aria-label="Catalog breakdown donut chart">
            <circle cx="72" cy="72" r={R} fill="none" stroke="var(--sunken)" strokeWidth="18" />
            {segments.map((seg) => (
              <circle
                key={seg.id}
                cx="72"
                cy="72"
                r={R}
                fill="none"
                stroke={seg.color}
                strokeWidth={active === seg.idx ? 22 : 17}
                strokeDasharray={`${seg.dash} ${C}`}
                strokeDashoffset={seg.offset}
                onMouseEnter={() => setActive(seg.idx)}
                className="cursor-pointer transition-opacity"
                opacity={active === seg.idx ? 1 : 0.72}
              />
            ))}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-[22px] font-semibold leading-none tabular-nums text-[var(--text-primary)]">{cur.pct}%</span>
            <span className="mt-1 text-[10px] font-semibold text-[var(--text-secondary)]">{cur.label.split(' ')[0]}</span>
          </div>
        </div>

        <div className="flex-1 space-y-2">
          {SLICES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[12px] transition-colors ${
                active === i ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                {s.label}
              </span>
              <span className="font-mono text-[11px] tabular-nums">{s.pct}%</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
