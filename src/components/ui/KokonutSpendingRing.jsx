import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_CATEGORIES = [
  { name: 'Cat Breeds', amount: 420, tone: 'var(--component-accent, #007aff)', change: 12 },
  { name: 'Botany', amount: 260, tone: 'var(--text-primary)', change: 4 },
  { name: 'Maps & Folios', amount: 180, tone: 'var(--text-secondary)', change: -3 },
  { name: 'Periodicals', amount: 110, tone: 'var(--text-subtle)', change: 2 },
];

/**
 * KokonutSpendingRing — segmented donut ring chart with interactive category focus.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutSpendingRing({
  title = 'Shelf distribution',
  categories = DEFAULT_CATEGORIES,
  unitLabel = 'volumes',
  className = '',
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  const total = categories.reduce((sum, c) => sum + c.amount, 0) || 1;
  const r = 46;
  const circ = 2 * Math.PI * r;
  const segments = categories.reduce((acc, cat) => {
    const prevOffset = acc.length > 0 ? acc[acc.length - 1].nextOffset : 0;
    const frac = cat.amount / total;
    acc.push({
      ...cat,
      dash: Math.max(2, frac * circ - 4),
      dashOffset: -prevOffset * circ,
      nextOffset: prevOffset + frac,
    });
    return acc;
  }, []);

  const active = categories[activeIdx] || categories[0];

  return (
    <div className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="text-[13px] font-semibold text-[var(--text-primary)]">{title}</div>

      <div className="mt-3 flex items-center gap-4">
        <div className="relative h-[120px] w-[120px] shrink-0">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
            {segments.map((seg, i) => {
              const isHot = i === activeIdx;
              return (
                <motion.circle
                  key={seg.name}
                  cx="60"
                  cy="60"
                  r={r}
                  fill="none"
                  stroke={seg.tone}
                  strokeWidth={isHot ? 12 : 9}
                  strokeLinecap="round"
                  strokeDasharray={`${seg.dash} ${circ}`}
                  strokeDashoffset={seg.dashOffset}
                  animate={reduceMotion ? undefined : { strokeWidth: isHot ? 12 : 9, opacity: isHot ? 1 : 0.65 }}
                  transition={{ duration: 0.2 }}
                  className="cursor-pointer"
                  onMouseEnter={() => setActiveIdx(i)}
                  onClick={() => setActiveIdx(i)}
                />
              );
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[18px] font-semibold text-[var(--text-primary)] tabular-nums">
              {active?.amount}
            </span>
            <span className="text-[10px] text-[var(--text-subtle)]">{unitLabel}</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-1.5">
          {categories.map((cat, i) => {
            const isHot = i === activeIdx;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setActiveIdx(i)}
                onMouseEnter={() => setActiveIdx(i)}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-2 py-1 text-left text-[12px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                  isHot ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: cat.tone }} />
                  <span className="truncate">{cat.name}</span>
                </span>
                <span className="tabular-nums">{Math.round((cat.amount / total) * 100)}%</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
