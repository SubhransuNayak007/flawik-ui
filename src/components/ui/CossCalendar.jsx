import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function isSameDay(a, b) {
  return (
    a &&
    b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/**
 * CossCalendar — accessible month grid with keyboard-friendly day selection and today marker.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossCalendar({ initialDate }) {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [selected, setSelected] = useState(() => initialDate ?? today);
  const [viewMonth, setViewMonth] = useState(() => new Date(selected.getFullYear(), selected.getMonth(), 1));

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();

  const days = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const totalInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthTotal = new Date(year, month, 0).getDate();
    const cells = [];

    for (let i = firstDay - 1; i >= 0; i -= 1) {
      cells.push({ date: new Date(year, month - 1, prevMonthTotal - i), outside: true });
    }
    for (let d = 1; d <= totalInMonth; d += 1) {
      cells.push({ date: new Date(year, month, d), outside: false });
    }
    while (cells.length < 42) {
      const nextDay = cells.length - firstDay - totalInMonth + 1;
      cells.push({ date: new Date(year, month + 1, nextDay), outside: true });
    }
    return cells;
  }, [year, month]);

  const moveMonth = (delta) => {
    setViewMonth(new Date(year, month + delta, 1));
  };

  return (
    <div
      data-slot="calendar"
      role="application"
      aria-label="Cat care calendar"
      className="w-fit rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => moveMonth(-1)}
          aria-label="Previous month"
          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-[var(--text-primary)] outline-none transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <div aria-live="polite" className="text-[14px] font-semibold text-[var(--text-primary)]">
          {MONTHS[month]} {year}
        </div>
        <button
          type="button"
          onClick={() => moveMonth(1)}
          aria-label="Next month"
          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-[var(--text-primary)] outline-none transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      <table className="border-collapse" role="grid">
        <thead>
          <tr>
            {WEEKDAYS.map((day) => (
              <th
                key={day}
                scope="col"
                className="size-9 p-0 text-center text-[11px] font-semibold text-[var(--text-subtle)]"
              >
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <tr key={row}>
              {days.slice(row * 7, row * 7 + 7).map(({ date, outside }) => {
                const isSelected = isSameDay(date, selected);
                const isToday = isSameDay(date, today);
                return (
                  <td key={date.toISOString()} className="p-px text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(date);
                        if (outside) {
                          setViewMonth(new Date(date.getFullYear(), date.getMonth(), 1));
                        }
                      }}
                      aria-label={date.toDateString()}
                      aria-pressed={isSelected}
                      aria-current={isToday ? 'date' : undefined}
                      className={`relative flex size-9 cursor-pointer items-center justify-center rounded-lg text-[13px] outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                        isSelected
                          ? 'bg-[var(--component-accent-fill,#0071EB)] font-semibold text-white'
                          : outside
                            ? 'text-[var(--text-subtle)] hover:bg-[var(--sunken)]'
                            : 'text-[var(--text-primary)] hover:bg-[var(--sunken)]'
                      }`}
                    >
                      {date.getDate()}
                      {isToday && (
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute bottom-1 h-1 w-1 rounded-full ${isSelected ? 'bg-white' : 'bg-[var(--component-accent,#007AFF)]'}`}
                        />
                      )}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2.5 border-t border-[var(--border)] pt-2 text-center text-[12px] text-[var(--text-secondary)]">
        Selected: {selected.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
      </p>
    </div>
  );
}
