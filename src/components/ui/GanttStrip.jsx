import React from 'react';

const TASKS = [
  { label: 'Morning sill', left: '4%', width: '32%', active: true },
  { label: 'Rug patrol', left: '26%', width: '36%', active: false },
  { label: 'Sofa nap', left: '54%', width: '40%', active: true },
];

/**
 * GanttStrip — compact horizontal schedule bars using pure neutral and blue tokens.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function GanttStrip() {
  return (
    <div className="w-full max-w-[360px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <div className="mb-3 flex justify-between text-[11px] font-mono text-[var(--text-subtle)]">
        <span>08:00</span>
        <span>12:00</span>
        <span>16:00</span>
        <span>20:00</span>
      </div>
      <div className="space-y-2.5">
        {TASKS.map((t) => (
          <div key={t.label} className="relative h-8 rounded-lg bg-[var(--sunken)]">
            <div
              style={{ left: t.left, width: t.width }}
              className={`absolute inset-y-1 flex items-center truncate rounded-md px-2.5 text-[11px] font-semibold ${
                t.active
                  ? 'bg-[var(--component-accent-fill)] text-white'
                  : 'border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
              }`}
            >
              {t.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
