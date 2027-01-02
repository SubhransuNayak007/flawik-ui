import React, { createContext, useContext, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const CalendarContext = createContext({
  year: 2027,
  month: 0,
  selectedDate: null,
  selectDate: () => {},
  prevMonth: () => {},
  nextMonth: () => {},
  setYear: () => {},
  isYearPickerOpen: false,
  setIsYearPickerOpen: () => {},
  today: new Date(),
});

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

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

function CalendarRoot({
  children,
  className = "",
  value: controlledValue,
  defaultValue = null,
  onChange,
  isYearPickerOpen: controlledYearOpen,
  defaultYearPickerOpen = false,
  onYearPickerOpenChange,
  ...props
}) {
  const today = useMemo(() => new Date(), []);
  const initialDate = controlledValue ?? defaultValue ?? today;
  const [internalDate, setInternalDate] = useState(defaultValue);
  const [year, setYear] = useState(initialDate.getFullYear());
  const [month, setMonth] = useState(initialDate.getMonth());
  const [internalYearOpen, setInternalYearOpen] = useState(defaultYearPickerOpen);

  const selectedDate = controlledValue !== undefined ? controlledValue : internalDate;
  const isYearPickerOpen =
    controlledYearOpen !== undefined ? controlledYearOpen : internalYearOpen;

  const setIsYearPickerOpen = (next) => {
    if (controlledYearOpen === undefined) setInternalYearOpen(next);
    onYearPickerOpenChange?.(next);
  };

  const selectDate = (d) => {
    if (controlledValue === undefined) setInternalDate(d);
    onChange?.(d);
  };

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const ctx = useMemo(
    () => ({
      year,
      month,
      selectedDate,
      selectDate,
      prevMonth,
      nextMonth,
      setYear,
      isYearPickerOpen,
      setIsYearPickerOpen,
      today,
    }),
    [year, month, selectedDate, isYearPickerOpen, today]
  );

  return (
    <CalendarContext.Provider value={ctx}>
      <div
        role="application"
        aria-label="Calendar"
        data-slot="calendar"
        className={`w-[280px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)] ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </CalendarContext.Provider>
  );
}

function CalendarHeader({ children, className = "", ...props }) {
  return (
    <div
      data-slot="calendar-header"
      className={`mb-3 flex items-center justify-between gap-2 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function CalendarHeading({ className = "", ...props }) {
  const { year, month } = useContext(CalendarContext);
  return (
    <span
      data-slot="calendar-heading"
      className={`text-sm font-semibold text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {MONTH_NAMES[month]} {year}
    </span>
  );
}

function CalendarNavButton({ slot, className = "", children, onClick, ...props }) {
  const { prevMonth, nextMonth } = useContext(CalendarContext);
  const isPrev = slot === "previous";

  return (
    <button
      type="button"
      aria-label={isPrev ? "Previous month" : "Next month"}
      data-slot="calendar-nav-button"
      onClick={(e) => {
        onClick?.(e);
        if (isPrev) prevMonth();
        else nextMonth();
      }}
      className={`flex h-7 w-7 items-center justify-center rounded-lg border border-transparent text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children ??
        (isPrev ? (
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        ) : (
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        ))}
    </button>
  );
}

function CalendarGrid({ className = "", ...props }) {
  const { year, month, selectedDate, selectDate, today, isYearPickerOpen } =
    useContext(CalendarContext);

  if (isYearPickerOpen) return null;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const cells = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ date: new Date(year, month - 1, prevMonthDays - i), outside: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(year, month, d), outside: false });
  }
  while (cells.length % 7 !== 0) {
    cells.push({
      date: new Date(year, month + 1, cells.length - firstDay - daysInMonth + 1),
      outside: true,
    });
  }

  return (
    <div data-slot="calendar-grid" className={`space-y-1 ${className}`.trim()} {...props}>
      <div className="grid grid-cols-7 text-center">
        {WEEKDAYS.map((wd) => (
          <span
            key={wd}
            data-slot="calendar-header-cell"
            className="py-1 text-[11px] font-semibold text-[var(--text-subtle)]"
          >
            {wd}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-0.5 text-center">
        {cells.map(({ date, outside }) => {
          const selected = isSameDay(date, selectedDate);
          const isToday = isSameDay(date, today);
          return (
            <button
              key={date.toISOString()}
              type="button"
              aria-label={date.toDateString()}
              aria-pressed={selected}
              data-slot="calendar-cell"
              data-selected={selected ? "true" : undefined}
              onClick={() => selectDate(date)}
              className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                selected
                  ? "bg-[var(--component-accent-fill,#0071EB)] font-semibold text-[var(--text-inverse)]"
                  : isToday
                    ? "border border-[var(--component-accent,#007AFF)] font-semibold text-[var(--component-accent,#007AFF)]"
                    : outside
                      ? "text-[var(--text-subtle)] opacity-45 hover:bg-[var(--sunken)]"
                      : "text-[var(--text-primary)] hover:bg-[var(--sunken)]"
              }`}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const HeroUiCalendar = Object.assign(CalendarRoot, {
  Header: CalendarHeader,
  Heading: CalendarHeading,
  NavButton: CalendarNavButton,
  Grid: CalendarGrid,
});

export default HeroUiCalendar;
