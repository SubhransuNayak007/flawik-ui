import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function isSameDay(a, b) {
  return (
    a &&
    b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < 42; i++) {
    const dayNum = i - startOffset + 1;
    const date = new Date(year, month, dayNum);
    const outside = dayNum < 1 || dayNum > daysInMonth;
    cells.push({ date, outside });
  }
  return cells;
}

export function Calendar({
  selected: controlledSelected,
  defaultSelected,
  onSelect,
  showOutsideDays = true,
  className,
  ...props
}) {
  const today = useMemo(() => new Date(), []);
  const [uncontrolledSelected, setUncontrolledSelected] = useState(defaultSelected ?? today);
  const selected = controlledSelected !== undefined ? controlledSelected : uncontrolledSelected;

  const [viewDate, setViewDate] = useState(() => {
    const base = selected instanceof Date ? selected : today;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const cells = useMemo(() => buildMonthGrid(year, month), [year, month]);

  const monthLabel = viewDate.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });

  const handleSelect = (date) => {
    if (controlledSelected === undefined) setUncontrolledSelected(date);
    onSelect?.(date);
  };

  return (
    <div
      data-slot="calendar"
      className={cx(
        "w-fit rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-3 text-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          className="inline-flex size-7 items-center justify-center rounded-md text-[var(--text-secondary,#525252)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] hover:text-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="text-sm font-semibold select-none">{monthLabel}</div>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          className="inline-flex size-7 items-center justify-center rounded-md text-[var(--text-secondary,#525252)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] hover:text-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      <table className="w-full border-collapse" role="grid" aria-label={monthLabel}>
        <thead>
          <tr className="flex">
            {WEEKDAYS.map((day) => (
              <th
                key={day}
                scope="col"
                className="w-8 pb-2 text-center text-xs font-normal text-[var(--text-subtle,#737373)] select-none"
              >
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="flex flex-col gap-1">
          {Array.from({ length: 6 }, (_, weekIdx) => (
            <tr key={weekIdx} className="flex">
              {cells.slice(weekIdx * 7, weekIdx * 7 + 7).map(({ date, outside }) => {
                const isSelected = isSameDay(date, selected);
                const isToday = isSameDay(date, today);
                if (outside && !showOutsideDays) {
                  return <td key={date.toISOString()} className="size-8" />;
                }
                return (
                  <td key={date.toISOString()} className="p-0 text-center">
                    <button
                      type="button"
                      data-slot="calendar-day"
                      aria-label={date.toLocaleDateString(undefined, {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                      aria-pressed={isSelected}
                      onClick={() => handleSelect(date)}
                      className={cx(
                        "flex size-8 items-center justify-center rounded-md text-xs tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
                        isSelected
                          ? "bg-[var(--component-accent-fill,#0071EB)] font-semibold text-white"
                          : isToday
                          ? "bg-[var(--sunken,#F5F5F5)] font-semibold text-[var(--text-primary,#0A0A0A)]"
                          : outside
                          ? "text-[var(--text-subtle,#737373)] opacity-50 hover:bg-[var(--sunken,#F5F5F5)]"
                          : "text-[var(--text-primary,#0A0A0A)] hover:bg-[var(--sunken,#F5F5F5)]"
                      )}
                    >
                      {date.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Calendar;
