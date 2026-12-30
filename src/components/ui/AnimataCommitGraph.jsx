import React, { useState } from 'react';

const WEEKS = [
  { w: 'W1', count: 14 },
  { w: 'W2', count: 22 },
  { w: 'W3', count: 18 },
  { w: 'W4', count: 31 },
  { w: 'W5', count: 27 },
  { w: 'W6', count: 36 },
  { w: 'W7', count: 29 },
  { w: 'W8', count: 42 },
];

const MAX = Math.max(...WEEKS.map((x) => x.count));
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataCommitGraph — interactive 8-week commit velocity chart with
 * clickable bar selection and peak highlight.
 * Inspired by codse/animata (MIT).
 */
export default function AnimataCommitGraph({ className = '' }) {
  const [active, setActive] = useState(7);
  const cur = WEEKS[active];
  const total = WEEKS.reduce((s, x) => s + x.count, 0);

  return (
    <div className={`w-full max-w-[400px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-baseline justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Commit Velocity</p>
          <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
            {cur.w}: {cur.count} commits ({total} total)
          </p>
        </div>
        <span className="rounded-full bg-[var(--component-accent)]/12 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--component-accent)]">
          Peak {MAX}
        </span>
      </div>

      <div className="flex h-[118px] items-end gap-2 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] px-3 pt-4 pb-2">
        {WEEKS.map((item, i) => {
          const ratio = Math.max(0.12, item.count / MAX);
          const isAct = i === active;
          return (
            <button
              key={item.w}
              type="button"
              aria-label={`${item.w}: ${item.count} commits`}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`flex h-full flex-1 flex-col items-center justify-end gap-1 ${FOCUS}`}
            >
              <span
                aria-hidden="true"
                className={`block h-full w-full origin-bottom rounded-t-md transition-colors ${
                  isAct ? 'bg-[var(--component-accent)]' : 'bg-[var(--border-strong)]'
                }`}
                style={{ transform: `scaleY(${ratio})` }}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-1.5 flex justify-between px-3 font-mono text-[10px] text-[var(--text-subtle)]">
        {WEEKS.map((item, i) => (
          <span key={item.w} className={i === active ? 'font-semibold text-[var(--component-accent)]' : ''}>
            {item.w}
          </span>
        ))}
      </div>
    </div>
  );
}
