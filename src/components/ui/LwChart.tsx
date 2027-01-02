// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState } from 'react';
import { cn } from './lw/cn';

const SAMPLE = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 55 },
  { label: 'Thu', value: 84 },
  { label: 'Fri', value: 73 },
  { label: 'Sat', value: 92 },
  { label: 'Sun', value: 61 },
];

export interface ChartProps {
  data?: Array<{ label: string; value: number }>;
  className?: string;
}

export function Chart({ data = SAMPLE, className }: ChartProps) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <div className={cn('w-full max-w-[440px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5', className)}>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[13px] font-semibold text-[var(--text-primary)]">Library copies</p>
          <p className="text-[12px] text-[var(--text-secondary)]">
            {hover !== null ? `${data[hover].label}: ${data[hover].value}` : 'Hover a bar to inspect'}
          </p>
        </div>
        <span className="font-mono text-[12px] font-semibold text-[var(--component-accent)]">
          {data.reduce((s, d) => s + d.value, 0)}
        </span>
      </div>
      <div className="grid h-[140px] grid-cols-7 items-end gap-2">
        {data.map((d, i) => {
          const pct = Math.max(8, Math.round((d.value / max) * 100));
          const active = hover === i;
          return (
            <button
              key={d.label}
              type="button"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              className="flex h-full flex-col items-center justify-end gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]"
            >
              <div
                className={cn(
                  'w-full rounded-t-md transition-colors',
                  active ? 'bg-[var(--component-accent-fill)]' : 'bg-[var(--border-strong)]'
                )}
                style={{ height: `${pct}%` }}
              />
              <span className="text-[10px] font-medium text-[var(--text-subtle)]">{d.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Chart;
