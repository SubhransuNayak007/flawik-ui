import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

const DatePickerContext = createContext({
  isOpen: false,
  setIsOpen: () => {},
  selectedDate: null,
  setSelectedDate: () => {},
  isRequired: false,
  isDisabled: false,
  triggerRef: { current: null },
});

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function DatePickerRoot({
  value: controlledValue,
  defaultValue = '2026-12-29',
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

  const selectedDate = controlledValue !== undefined ? controlledValue : internalValue;
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setIsOpen = (next) => {
    if (isDisabled) return;
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const setSelectedDate = (next) => {
    if (isDisabled) return;
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
    setIsOpen(false);
    triggerRef.current?.focus();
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
    () => ({ isOpen, setIsOpen, selectedDate, setSelectedDate, isRequired, isDisabled, triggerRef }),
    [isOpen, selectedDate, isRequired, isDisabled],
  );

  return (
    <DatePickerContext.Provider value={contextValue}>
      <div
        ref={containerRef}
        data-slot="date-picker"
        data-required={isRequired ? 'true' : undefined}
        data-open={isOpen ? 'true' : undefined}
        className={`relative flex flex-col gap-1.5 ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </DatePickerContext.Provider>
  );
}

DatePickerRoot.displayName = 'HeroUI.DatePicker';

export function DatePickerTrigger({ children, className = '', onClick, ...props }) {
  const ctx = useContext(DatePickerContext);

  return (
    <button
      ref={ctx.triggerRef}
      type="button"
      disabled={ctx.isDisabled}
      aria-haspopup="dialog"
      aria-expanded={ctx.isOpen}
      data-slot="date-picker-trigger"
      onClick={(e) => {
        ctx.setIsOpen(!ctx.isOpen);
        onClick?.(e);
      }}
      className={`inline-flex w-56 items-center justify-between gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:opacity-50 ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

DatePickerTrigger.displayName = 'HeroUI.DatePicker.Trigger';

export function DatePickerTriggerIndicator({ children, className = '', ...props }) {
  return (
    <span
      aria-hidden="true"
      data-slot="date-picker-trigger-indicator"
      className={`inline-flex shrink-0 items-center text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children || <Calendar className="h-4 w-4" />}
    </span>
  );
}

DatePickerTriggerIndicator.displayName = 'HeroUI.DatePicker.TriggerIndicator';

export function DatePickerPopover({ children, className = '', ...props }) {
  const ctx = useContext(DatePickerContext);
  const initialDate = ctx.selectedDate ? new Date(`${ctx.selectedDate}T00:00:00`) : new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  if (!ctx.isOpen) return null;

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const formatIso = (d) =>
    `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-label="Choose date"
      data-slot="date-picker-popover"
      className={`absolute top-full left-0 z-50 mt-1.5 w-64 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3 shadow-lg ${className}`.trim()}
      {...props}
    >
      {children || (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              onClick={prevMonth}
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
              onClick={nextMonth}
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
          <div className="grid grid-cols-7 gap-0.5 text-center">
            {cells.map((day, idx) => {
              if (!day) return <span key={`empty-${idx}`} />;
              const iso = formatIso(day);
              const isSelected = ctx.selectedDate === iso;
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => ctx.setSelectedDate(iso)}
                  aria-pressed={isSelected}
                  className={`h-8 w-8 rounded-full text-xs tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                    isSelected
                      ? 'bg-[var(--component-accent-fill,#0071EB)] font-semibold text-[var(--text-inverse)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--sunken)]'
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

DatePickerPopover.displayName = 'HeroUI.DatePicker.Popover';

const HeroUiDatePicker = Object.assign(DatePickerRoot, {
  Trigger: DatePickerTrigger,
  TriggerIndicator: DatePickerTriggerIndicator,
  Popover: DatePickerPopover,
});

export default HeroUiDatePicker;
