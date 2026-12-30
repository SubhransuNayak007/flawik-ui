import React, { useState } from 'react';

const ZONES = [
  { name: 'East sill', min: 25, q1: 42, med: 58, q3: 74, max: 90 },
  { name: 'Sofa', min: 18, q1: 36, med: 52, q3: 68, max: 82 },
  { name: 'Shelf', min: 32, q1: 48, med: 64, q3: 80, max: 95 },
  { name: 'Paper box', min: 40, q1: 55, med: 70, q3: 84, max: 96 },
  { name: 'Bench', min: 22, q1: 34, med: 49, q3: 61, max: 76 },
];

const W = 380;
const H = 152;
const PAD = 18;

/**
 * SmoothBoxPlotChart — interactive SVG box-and-whisker distribution chart
 * comparing catnap durations across five sunlit library zones.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothBoxPlotChart({ className = '' }) {
  const [active, setActive] = useState(3);
  const z = ZONES[active];
  const yOf = (v) => H - PAD - ((v - 10) / 92) * (H - PAD * 2);

  return (
    <div className={`w-full max-w-[440px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-baseline justify-between gap-2 pb-2">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Nap distribution by zone</p>
          <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
            {z.name}: median {z.med}m, IQR {z.q1} to {z.q3}m
          </p>
        </div>
        <span className="rounded-full bg-[var(--component-accent)]/12 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--component-accent)]">
          Max {z.max}m
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="h-[156px] w-full" role="img" aria-label="Interactive box plot chart">
        {[0.25, 0.5, 0.75].map((pct) => (
          <line
            key={pct}
            x1={PAD}
            x2={W - PAD}
            y1={PAD + pct * (H - PAD * 2)}
            y2={PAD + pct * (H - PAD * 2)}
            stroke="var(--border)"
            strokeDasharray="3 4"
          />
        ))}

        {ZONES.map((item, i) => {
          const cx = PAD + (i + 0.5) * ((W - PAD * 2) / ZONES.length);
          const isAct = i === active;
          const color = isAct ? '#007AFF' : 'var(--text-primary)';
          return (
            <g
              key={item.name}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className="cursor-pointer"
            >
              <rect x={cx - 28} y={0} width={56} height={H} fill="transparent" />
              <line x1={cx} x2={cx} y1={yOf(item.max)} y2={yOf(item.min)} stroke={color} strokeWidth="1.6" />
              <line x1={cx - 9} x2={cx + 9} y1={yOf(item.max)} y2={yOf(item.max)} stroke={color} strokeWidth="1.6" />
              <line x1={cx - 9} x2={cx + 9} y1={yOf(item.min)} y2={yOf(item.min)} stroke={color} strokeWidth="1.6" />
              <rect
                x={cx - 15}
                y={yOf(item.q3)}
                width={30}
                height={Math.max(8, yOf(item.q1) - yOf(item.q3))}
                rx={5}
                fill={isAct ? '#007AFF' : 'var(--surface)'}
                fillOpacity={isAct ? 0.22 : 1}
                stroke={color}
                strokeWidth="1.8"
              />
              <line x1={cx - 15} x2={cx + 15} y1={yOf(item.med)} y2={yOf(item.med)} stroke={color} strokeWidth="2.4" />
            </g>
          );
        })}
      </svg>

      <div className="mt-1 flex justify-around px-2 text-[11px] text-[var(--text-subtle)]">
        {ZONES.map((item, i) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setActive(i)}
            className={`rounded px-1.5 py-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] ${
              i === active ? 'font-semibold text-[var(--component-accent)]' : 'hover:text-[var(--text-primary)]'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
