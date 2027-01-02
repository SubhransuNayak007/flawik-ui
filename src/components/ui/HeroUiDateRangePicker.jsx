import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

const DateRangePickerContext = createContext({
  isOpen: false,
  setIsOpen: () => {},
  range: { start: null, end: null },
  pickDate: () => {},
  isRequired: false,
  isDisabled: false,
  triggerRef: { current: null },
});

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function DateRangePickerRoot({
  value: controlledValue,
  defaultValue = { start: '2026-12-10', end: '2026-12-16' },
  onChange,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  isRequired = false,
  isDisabled = false,
  className = '',
  children,
  ...props
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  const range = controlledValue !== undefined ? controlledValue : internalValue;
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setIsOpen = (next) => {
    if (isDisabled) return;
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const updateRange = (next) => {
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
  };

  const pickDate = (iso) => {
    if (!range.start || (range.start && range.end)) {
      updateRange({ start: iso, end: null });
    } else if (iso < range.start) {
      updateRange({ start: iso, end: range.start });
      setIsOpen(false);
    } else {
      updateRange({ start: range.start, end: iso });
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const contextValue = useMemo(
    () => ({ isOpen, setIsOpen, range, pickDate, isRequired, isDisabled, triggerRef }),
    [isOpen, range, isRequired, isDisabled],
  );

  return (
    <DateRangePickerContext.Provider value={contextValue}>
      <div
        ref={containerRef}
        data-slot="date-range-picker"
        data-required={isRequired ? 'true' : undefined}
        data-open={isOpen ? 'true' : undefined}
        className={`relative flex flex-col gap-1.5 ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </DateRangePickerContext.Provider>
  );
}

DateRangePickerRoot.displayName = 'HeroUI.DateRangePicker';

export function DateRangePickerTrigger({ children, className = '', onClick, ...props }) {
  const ctx = useContext(DateRangePickerContext);

  return (
    <button
      ref={ctx.triggerRef}
      type="button"
      disabled={ctx.isDisabled}
      aria-haspopup="dialog"
      aria-expanded={ctx.isOpen}
      data-slot="date-range-picker-trigger"
      onClick={(e) => {
        ctx.setIsOpen(!ctx.isOpen);
        onClick?.(e);
      }}
      className={`inline-flex items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:opacity-50 ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

DateRangePickerTrigger.displayName = 'HeroUI.DateRangePicker.Trigger';

export function DateRangePickerTriggerIndicator({ children, className = '', ...props }) {
  return (
    <span
      aria-hidden="true"
      data-slot="date-range-picker-trigger-indicator"
      className={`inline-flex shrink-0 items-center text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children || <Calendar className="h-4 w-4" />}
    </span>
  );
}

DateRangePickerTriggerIndicator.displayName = 'HeroUI.DateRangePicker.TriggerIndicator';

export function DateRangePickerRangeSeparator({ children = ' – ', className = '', ...props }) {
  return (
    <span
      aria-hidden="true"
      data-slot="date-range-picker-range-separator"
      className={`text-[var(--text-subtle)] ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}

DateRangePickerRangeSeparator.displayName = 'HeroUI.DateRangePicker.RangeSeparator';

export function DateRangePickerPopover({ children, className = '', ...props }) {
  const ctx = useContext(DateRangePickerContext);
  const initialDate = ctx.range.start ? new Date(`${ctx.range.start}T00:00:00`) : new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  if (!ctx.isOpen) return null;

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);

  const formatIso = (d) =>
    `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-label="Choose date range"
      data-slot="date-range-picker-popover"
      className={`absolute top-full left-0 z-50 mt-1.5 w-64 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3 shadow-lg ${className}`.trim()}
      {...props}
    >
      {children || (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => {
                if (viewMonth === 0) {
                  setViewMonth(11);
                  setViewYear((y) => y - 1);
                } else {
                  setViewMonth((m) => m - 1);
                }
              }}
              className="rounded-lg p-1 text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs font-semibold text-[var(--text-primary)]">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => {
                if (viewMonth === 11) {
                  setViewMonth(0);
                  setViewYear((y) => y + 1);
                } else {
                  setViewMonth((m) => m + 1);
                }
              }}
              className="rounded-lg p-1 text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-0.5 text-center text-[11px] text-[var(--text-subtle)]">
            {WEEKDAYS.map((w) => (
              <span key={w} className="py-1">
                {w}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-0.5 text-center">
            {cells.map((day, idx) => {
              if (!day) return <span key={`empty-${idx}`} />;
              const iso = formatIso(day);
              const isStart = ctx.range.start === iso;
              const isEnd = ctx.range.end === iso;
              const isBetween =
                ctx.range.start &&
                ctx.range.end &&
                iso > ctx.range.start &&
                iso < ctx.range.end;

              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => ctx.pickDate(iso)}
                  aria-pressed={isStart || isEnd}
                  className={`h-8 text-xs tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                    isStart || isEnd
                      ? 'rounded-full bg-[var(--component-accent-fill,#0071EB)] font-semibold text-[var(--text-inverse)]'
                      : isBetween
                        ? 'bg-[var(--sunken)] text-[var(--text-primary)]'
                        : 'rounded-full text-[var(--text-primary)] hover:bg-[var(--sunken)]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

DateRangePickerPopover.displayName = 'HeroUI.DateRangePicker.Popover';

const HeroUiDateRangePicker = Object.assign(DateRangePickerRoot, {
  Trigger: DateRangePickerTrigger,
  TriggerIndicator: DateRangePickerTriggerIndicator,
  RangeSeparator: DateRangePickerRangeSeparator,
  Popover: DateRangePickerPopover,
});

export default HeroUiDateRangePicker;
