import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const SERIES = [
  { label: 'Mon', value: 18 },
  { label: 'Tue', value: 24 },
  { label: 'Wed', value: 21 },
  { label: 'Thu', value: 32 },
  { label: 'Fri', value: 29 },
  { label: 'Sat', value: 41 },
  { label: 'Sun', value: 48 },
];

export default function SparklineMetricTile() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const w = 260;
  const h = 76;
  const max = Math.max(...SERIES.map((d) => d.value));
  const min = Math.min(...SERIES.map((d) => d.value));

  const points = SERIES.map((d, i) => {
    const x = (i / (SERIES.length - 1)) * w;
    const y = h - 10 - ((d.value - min) / (max - min || 1)) * (h - 20);
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${w} ${h} L 0 ${h} Z`;

  const current = activeIdx !== null ? points[activeIdx] : points[points.length - 1];

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[12px] text-[var(--text-secondary)]">Sunbeam naps logged</p>
          <p className="mt-1 text-[32px] font-semibold leading-none tracking-[-0.03em] text-[var(--text-primary)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {current.value}
          </p>
        </div>
        <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)]">
          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          {current.label}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="mt-4 h-20 w-full cursor-crosshair overflow-visible"
        onPointerLeave={() => setActiveIdx(null)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          setActiveIdx(Math.round(ratio * (points.length - 1)));
        }}
        role="img"
        aria-label="Weekly sunbeam naps sparkline"
      >
        <path d={areaPath} fill="var(--component-accent, #007aff)" fillOpacity="0.1" />
        <path
          d={linePath}
          fill="none"
          stroke="var(--component-accent, #007aff)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1={current.x}
          y1={0}
          x2={current.x}
          y2={h}
          stroke="var(--border-strong)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle
          cx={current.x}
          cy={current.y}
          r="4.5"
          fill="var(--component-accent, #007aff)"
          stroke="var(--surface)"
          strokeWidth="2"
        />
      </svg>

      <p className="mt-2 text-[11px] text-[var(--text-subtle)]">
        Scrub across the line to inspect daily readings.
      </p>
    </div>
  );
}
