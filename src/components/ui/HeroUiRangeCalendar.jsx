import React, { createContext, useContext, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function sameDay(a, b) {
  return (
    a &&
    b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function normalizeDate(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

const RangeCalendarContext = createContext({
  viewDate: new Date(),
  setViewDate: () => {},
  range: { start: null, end: null },
  selectDate: () => {},
});

function RangeCalendarRoot({
  children,
  className = "",
  value: controlledValue,
  defaultValue,
  onChange,
  "aria-label": ariaLabel = "Date range calendar",
  ...props
}) {
  const initialStart = defaultValue?.start ? normalizeDate(defaultValue.start) : null;
  const initialEnd = defaultValue?.end ? normalizeDate(defaultValue.end) : null;
  const [internalRange, setInternalRange] = useState({ start: initialStart, end: initialEnd });
  const range = controlledValue ?? internalRange;

  const [viewDate, setViewDate] = useState(() => {
    const base = range?.start ?? new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const selectDate = (date) => {
    const d = normalizeDate(date);
    let next;
    if (!range?.start || (range.start && range.end)) {
      next = { start: d, end: null };
    } else if (d < range.start) {
      next = { start: d, end: range.start };
    } else {
      next = { start: range.start, end: d };
    }
    if (controlledValue === undefined) {
      setInternalRange(next);
    }
    onChange?.(next);
  };

  const contextValue = useMemo(
    () => ({ viewDate, setViewDate, range, selectDate }),
    [viewDate, range]
  );

  return (
    <RangeCalendarContext.Provider value={contextValue}>
      <div
        role="application"
        aria-label={ariaLabel}
        data-slot="range-calendar"
        className={`w-[280px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`.trim()}
        {...props}
      >
        {children ?? (
          <>
            <RangeCalendarHeader>
              <RangeCalendarNavButton slot="previous" />
              <RangeCalendarHeading />
              <RangeCalendarNavButton slot="next" />
            </RangeCalendarHeader>
            <RangeCalendarGrid>
              <RangeCalendarGridHeader />
              <RangeCalendarGridBody />
            </RangeCalendarGrid>
          </>
        )}
      </div>
    </RangeCalendarContext.Provider>
  );
}

function RangeCalendarHeader({ children, className = "", ...props }) {
  return (
    <div
      data-slot="range-calendar-header"
      className={`mb-3 flex items-center justify-between gap-2 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function RangeCalendarHeading({ className = "", ...props }) {
  const { viewDate } = useContext(RangeCalendarContext);

  return (
    <h2
      data-slot="range-calendar-heading"
      className={`m-0 text-sm font-semibold text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {MONTHS[viewDate.getMonth()]} {viewDate.getFullYear()}
    </h2>
  );
}

function RangeCalendarNavButton({ children, className = "", slot = "next", onClick, ...props }) {
  const { viewDate, setViewDate } = useContext(RangeCalendarContext);

  const handleClick = (e) => {
    onClick?.(e);
    const delta = slot === "previous" ? -1 : 1;
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + delta, 1));
  };

  return (
    <button
      type="button"
      aria-label={slot === "previous" ? "Previous month" : "Next month"}
      data-slot="range-calendar-nav-button"
      onClick={handleClick}
      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children ??
        (slot === "previous" ? (
          <ChevronLeft className="h-4 w-4" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        ))}
    </button>
  );
}

function RangeCalendarGrid({ children, className = "", ...props }) {
  return (
    <div role="grid" data-slot="range-calendar-grid" className={`flex flex-col gap-1 ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

function RangeCalendarGridHeader({ className = "", ...props }) {
  return (
    <div
      role="row"
      data-slot="range-calendar-grid-header"
      className={`grid grid-cols-7 text-center ${className}`.trim()}
      {...props}
    >
      {WEEKDAYS.map((day) => (
        <RangeCalendarHeaderCell key={day}>{day}</RangeCalendarHeaderCell>
      ))}
    </div>
  );
}

function RangeCalendarHeaderCell({ children, className = "", ...props }) {
  return (
    <div
      role="columnheader"
      data-slot="range-calendar-header-cell"
      className={`py-1 text-xs font-semibold text-[var(--text-subtle)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function RangeCalendarGridBody({ className = "", ...props }) {
  const { viewDate } = useContext(RangeCalendarContext);
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(new Date(year, month, d));
  }

  return (
    <div
      role="rowgroup"
      data-slot="range-calendar-grid-body"
      className={`grid grid-cols-7 gap-y-1 ${className}`.trim()}
      {...props}
    >
      {cells.map((date, idx) =>
        date ? (
          <RangeCalendarCell key={date.toISOString()} date={date} />
        ) : (
          <div key={`empty-${idx}`} className="h-8" />
        )
      )}
    </div>
  );
}

function RangeCalendarCell({ date, className = "", ...props }) {
  const { range, selectDate } = useContext(RangeCalendarContext);
  const isStart = sameDay(date, range?.start);
  const isEnd = sameDay(date, range?.end);
  const inRange =
    range?.start && range?.end && date > range.start && date < range.end;
  const isEdge = isStart || isEnd;

  return (
    <div
      role="gridcell"
      aria-selected={isEdge || inRange ? "true" : "false"}
      data-slot="range-calendar-cell"
      className={`flex items-center justify-center ${
        inRange ? "bg-[var(--sunken)]" : ""
      } ${isStart && range?.end ? "rounded-l-lg bg-[var(--sunken)]" : ""} ${
        isEnd && range?.start ? "rounded-r-lg bg-[var(--sunken)]" : ""
      } ${className}`.trim()}
      {...props}
    >
      <button
        type="button"
        data-slot="range-calendar-cell-button"
        data-selected={isEdge ? "true" : undefined}
        onClick={() => selectDate(date)}
        className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
          isEdge
            ? "bg-[var(--component-accent-fill,#0071EB)] text-white"
            : "text-[var(--text-primary)] hover:bg-[var(--sunken)]"
        }`.trim()}
      >
        {date.getDate()}
      </button>
    </div>
  );
}

function RangeCalendarCellIndicator({ className = "", ...props }) {
  return (
    <span
      aria-hidden="true"
      data-slot="range-calendar-cell-indicator"
      className={`mt-0.5 h-1 w-1 rounded-full bg-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    />
  );
}

export const HeroUiRangeCalendar = Object.assign(RangeCalendarRoot, {
  Header: RangeCalendarHeader,
  Heading: RangeCalendarHeading,
  NavButton: RangeCalendarNavButton,
  Grid: RangeCalendarGrid,
  GridHeader: RangeCalendarGridHeader,
  GridBody: RangeCalendarGridBody,
  HeaderCell: RangeCalendarHeaderCell,
  Cell: RangeCalendarCell,
  CellIndicator: RangeCalendarCellIndicator,
});

export default HeroUiRangeCalendar;
