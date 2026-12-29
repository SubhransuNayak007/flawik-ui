import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * MiniCalendar — compact week strip date picker with active blue pill and
 * previous/next navigation. Adapted from shadcnblocks/kibo (MIT).
 */
const DAYS = [
  { key: '28', day: 'Mon', num: 28 },
  { key: '29', day: 'Tue', num: 29 },
  { key: '30', day: 'Wed', num: 30 },
  { key: '31', day: 'Thu', num: 31 },
  { key: '1', day: 'Fri', num: 1 },
  { key: '2', day: 'Sat', num: 2 },
  { key: '3', day: 'Sun', num: 3 },
];

export default function MiniCalendar({ className = '' }) {
  const [selected, setSelected] = useState('30');
  const [weekOffset, setWeekOffset] = useState(0);

  return (
    <div className={`inline-flex flex-col gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center justify-between px-1">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">
          {weekOffset === 0 ? 'Dec 2026' : weekOffset > 0 ? `Week +${weekOffset}` : `Week ${weekOffset}`}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous week"
            onClick={() => setWeekOffset((w) => w - 1)}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next week"
            onClick={() => setWeekOffset((w) => w + 1)}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        {DAYS.map((d) => {
          const active = selected === d.key;
          return (
            <button
              key={d.key}
              type="button"
              onClick={() => setSelected(d.key)}
              aria-pressed={active}
              className={`flex h-14 w-11 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl border text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                active
                  ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white font-semibold'
                  : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span className="text-[10.5px] opacity-80">{d.day}</span>
              <span className="font-mono text-[13.5px] tabular-nums">{d.num}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
