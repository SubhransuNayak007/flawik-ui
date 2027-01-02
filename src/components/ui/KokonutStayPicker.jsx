import React, { useState } from 'react';

const DAYS = Array.from({ length: 28 }, (_, i) => i + 1);
const BLOCKED = new Set([6, 13, 21]);

/**
 * KokonutStayPicker — reading-nook reservation calendar range picker with blocked days and minimum nights.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutStayPicker({
  title = 'Sunny Nook Reservation',
  minNights = 2,
  onReserve,
  className = '',
}) {
  const [start, setStart] = useState(9);
  const [end, setEnd] = useState(12);
  const [reserved, setReserved] = useState(false);

  const pickDay = (day) => {
    if (BLOCKED.has(day)) return;
    setReserved(false);
    if (!start || (start && end)) {
      setStart(day);
      setEnd(null);
      return;
    }
    if (day <= start) {
      setStart(day);
      setEnd(null);
      return;
    }
    const hasBlocked = Array.from({ length: day - start }, (_, i) => start + i).some((d) => BLOCKED.has(d));
    if (hasBlocked || day - start < minNights) {
      setStart(day);
      setEnd(null);
      return;
    }
    setEnd(day);
  };

  const nights = start && end ? end - start : 0;

  return (
    <div className={`w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">{title}</span>
        <span className="text-[11px] text-[var(--text-subtle)]">February</span>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className="pb-1 text-[10px] font-semibold text-[var(--text-subtle)]">
            {d}
          </span>
        ))}
        {DAYS.map((day) => {
          const isBlocked = BLOCKED.has(day);
          const isEdge = day === start || day === end;
          const inRange = start && end && day > start && day < end;
          return (
            <button
              key={day}
              type="button"
              disabled={isBlocked}
              onClick={() => pickDay(day)}
              className={`h-8 cursor-pointer rounded-lg text-[12px] font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                isBlocked
                  ? 'cursor-not-allowed text-[var(--text-subtle)] line-through opacity-40'
                  : isEdge
                    ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                    : inRange
                      ? 'bg-[var(--component-accent,#007aff)]/15 text-[var(--text-primary)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--sunken)]'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3">
        <span className="text-[12px] text-[var(--text-secondary)]">
          {nights > 0 ? `${nights} quiet days selected` : `Select at least ${minNights} days`}
        </span>
        <button
          type="button"
          disabled={nights < minNights}
          onClick={() => {
            setReserved(true);
            onReserve?.({ start, end, nights });
          }}
          className="h-8 cursor-pointer rounded-lg bg-[var(--accent)] px-3 text-[12px] font-semibold text-[var(--accent-contrast)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {reserved ? 'Reserved' : 'Reserve'}
        </button>
      </div>
    </div>
  );
}
