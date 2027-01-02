import React, { useState } from 'react';

const DATA = [
  { day: 'M', val: 38 },
  { day: 'T', val: 62 },
  { day: 'W', val: 48 },
  { day: 'T', val: 84 },
  { day: 'F', val: 71 },
  { day: 'S', val: 92 },
  { day: 'S', val: 56 },
];

export default function SparklineBarHybrid() {
  const [hovered, setHovered] = useState<number>(5);

  return (
    <div className="w-full max-w-sm rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex items-baseline justify-between">
        <span className="text-[12px] text-[var(--text-secondary)]">Daily shelf visits</span>
        <span className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {DATA[hovered].val}
        </span>
      </div>

      <div className="mt-5 grid h-28 grid-cols-7 items-end gap-2">
        {DATA.map((d, idx) => {
          const active = idx === hovered;
          return (
            <button
              key={`${d.day}-${idx}`}
              type="button"
              onMouseEnter={() => setHovered(idx)}
              onFocus={() => setHovered(idx)}
              onClick={() => setHovered(idx)}
              aria-label={`${d.day}: ${d.val}`}
              className="flex h-full flex-col items-center justify-end gap-1.5 outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] rounded"
            >
              <span
                className="w-full rounded-t-lg transition-colors"
                style={{
                  height: `${d.val}%`,
                  backgroundColor: active
                    ? 'var(--component-accent, #007aff)'
                    : 'var(--sunken)',
                }}
              />
              <span className={`text-[11px] font-semibold ${active ? 'text-[var(--text-primary)]' : 'text-[var(--text-subtle)]'}`}>
                {d.day}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
