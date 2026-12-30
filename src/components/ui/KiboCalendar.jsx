import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DAYS = Array.from({ length: 28 }, (_, i) => i + 1);
const DOW = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/**
 * KiboCalendar — crisp full-month interactive calendar picker highlighting selection in blue.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboCalendar() {
  const [month, setMonth] = useState(11);
  const [day, setDay] = useState(30);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="w-[276px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <button type="button" aria-label="Previous month" onClick={() => setMonth((m) => (m + 11) % 12)} className="rounded-lg p-1 hover:bg-[var(--sunken)]">
          <ChevronLeft className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
        </button>
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">{months[month]} 2026</span>
        <button type="button" aria-label="Next month" onClick={() => setMonth((m) => (m + 1) % 12)} className="rounded-lg p-1 hover:bg-[var(--sunken)]">
          <ChevronRight className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
        </button>
      </div>
      <div className="mb-1 grid grid-cols-7 text-center text-[10px] font-semibold text-[var(--text-subtle)]">
        {DOW.map((d, i) => <span key={i}>{d}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {DAYS.map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={day === d}
            onClick={() => setDay(d)}
            className={`h-8 rounded-lg font-mono text-[12px] tabular-nums focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              day === d
                ? 'bg-[var(--component-accent-fill)] font-semibold text-white'
                : 'text-[var(--text-primary)] hover:bg-[var(--sunken)]'
            }`}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}
