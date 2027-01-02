import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const RANGES = {
  '7d': { value: '1,041', delta: '+9.4%', up: true, note: 'New components shipped this week' },
  '30d': { value: '55,417', delta: '+14.2%', up: true, note: 'Total icons indexed in catalog' },
  '90d': { value: '12', delta: '-3.1%', up: false, note: 'Open monochrome warnings' },
};

export default function KpiDeltaCard() {
  const [range, setRange] = useState<keyof typeof RANGES>('7d');
  const current = RANGES[range];

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-[var(--text-secondary)]">Catalog snapshot</span>
        <div className="inline-flex rounded-full bg-[var(--sunken)] p-0.5 text-[11px] font-semibold">
          {(Object.keys(RANGES) as (keyof typeof RANGES)[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded-full px-2 py-0.5 outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                range === r
                  ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-subtle)]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-[34px] font-semibold leading-none tracking-[-0.03em] text-[var(--text-primary)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
        {current.value}
      </p>

      <div className="mt-3 flex items-center gap-2 text-[12px]">
        <span
          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-semibold ${
            current.up
              ? 'bg-[var(--component-accent,#007aff)]/10 text-[var(--component-accent,#007aff)]'
              : 'bg-[var(--sunken)] text-[var(--text-primary)]'
          }`}
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {current.up ? (
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {current.delta}
        </span>
        <span className="text-[var(--text-secondary)]">{current.note}</span>
      </div>
    </div>
  );
}
