import React from 'react';

const STATS = [
  { label: 'Components', value: '1,041' },
  { label: 'Categories', value: '12' },
  { label: 'Icons', value: '55K+' },
  { label: 'Hues in chrome', value: '1' },
];

export default function StatTickerStrip() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-2 divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
      {STATS.map((stat, idx) => (
        <div key={stat.label} className="flex flex-col gap-1 px-5 py-4">
          <span
            className={`text-[24px] font-semibold tracking-[-0.03em] ${
              idx === 3 ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-primary)]'
            }`}
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {stat.value}
          </span>
          <span className="text-[12px] text-[var(--text-secondary)]">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
