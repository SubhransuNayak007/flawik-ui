import React, { useContext } from "react";
import { ChevronRight } from "lucide-react";
import { CalendarContext } from "./HeroUiCalendar";

const MONTH_SHORT = [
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

function YearPickerTrigger({ children, className = "", ...props }) {
  const { year, month, isYearPickerOpen, setIsYearPickerOpen } = useContext(CalendarContext);

  return (
    <button
      type="button"
      aria-expanded={isYearPickerOpen}
      data-slot="year-picker-trigger"
      onClick={() => setIsYearPickerOpen(!isYearPickerOpen)}
      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {typeof children === "function" ? (
        children({ isOpen: isYearPickerOpen, monthYear: `${MONTH_SHORT[month]} ${year}` })
      ) : (
        <>
          <span>
            {MONTH_SHORT[month]} {year}
          </span>
          <ChevronRight
            aria-hidden="true"
            className={`h-3.5 w-3.5 text-[var(--text-subtle)] transition-transform duration-150 ${isYearPickerOpen ? "rotate-90 text-[var(--component-accent,#007AFF)]" : ""}`}
          />
        </>
      )}
    </button>
  );
}

function YearPickerGrid({
  className = "",
  minYear = 1990,
  maxYear = 2040,
  onSelectYear,
  ...props
}) {
  const { year, setYear, isYearPickerOpen, setIsYearPickerOpen } = useContext(CalendarContext);

  if (!isYearPickerOpen) return null;

  const years = [];
  for (let y = minYear; y <= maxYear; y++) years.push(y);

  return (
    <div
      role="listbox"
      aria-label="Choose year"
      data-slot="year-picker-grid"
      className={`grid max-h-[212px] grid-cols-3 gap-1 overflow-y-auto p-1 ${className}`.trim()}
      {...props}
    >
      {years.map((y) => {
        const active = y === year;
        return (
          <button
            key={y}
            type="button"
            role="option"
            aria-selected={active}
            onClick={() => {
              setYear(y);
              onSelectYear?.(y);
              setIsYearPickerOpen(false);
            }}
            className={`h-9 rounded-lg text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              active
                ? "bg-[var(--component-accent-fill,#0071EB)] font-semibold text-[var(--text-inverse)]"
                : "text-[var(--text-primary)] hover:bg-[var(--sunken)]"
            }`}
          >
            {y}
          </button>
        );
      })}
    </div>
  );
}

export const HeroUiCalendarYearPicker = Object.assign(
  function YearPickerRoot({ children }) {
    return <>{children}</>;
  },
  {
    Trigger: YearPickerTrigger,
    Grid: YearPickerGrid,
  }
);

export default HeroUiCalendarYearPicker;
