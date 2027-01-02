import React, { createContext, useContext, useMemo, useState } from 'react';

const DateInputGroupContext = createContext({
  variant: 'primary',
  fullWidth: false,
  isDisabled: false,
});

export function DateInputGroupRoot({
  variant = 'primary',
  fullWidth = false,
  isDisabled = false,
  className = '',
  children,
  ...props
}) {
  const contextValue = useMemo(
    () => ({ variant, fullWidth, isDisabled }),
    [variant, fullWidth, isDisabled],
  );

  const surfaceClass =
    variant === 'secondary'
      ? 'bg-[var(--sunken)] border-[var(--border)]'
      : 'bg-[var(--surface)] border-[var(--border-strong)]';

  return (
    <DateInputGroupContext.Provider value={contextValue}>
      <div
        role="group"
        data-slot="date-input-group"
        data-disabled={isDisabled ? 'true' : undefined}
        className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm text-[var(--text-primary)] ${surfaceClass} ${
          fullWidth ? 'w-full' : ''
        } ${isDisabled ? 'opacity-50' : ''} focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </DateInputGroupContext.Provider>
  );
}

DateInputGroupRoot.displayName = 'HeroUI.DateInputGroup';

export function DateInputGroupPrefix({ children, className = '', ...props }) {
  return (
    <div
      data-slot="date-input-group-prefix"
      className={`flex shrink-0 items-center text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

DateInputGroupPrefix.displayName = 'HeroUI.DateInputGroup.Prefix';

export function DateInputGroupInputContainer({ children, className = '', ...props }) {
  return (
    <div
      data-slot="date-input-group-input-container"
      className={`flex flex-1 items-center gap-1 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

DateInputGroupInputContainer.displayName = 'HeroUI.DateInputGroup.InputContainer';

export function DateInputGroupInput({ children, className = '', ...props }) {
  return (
    <div
      data-slot="date-input-group-input"
      className={`flex items-center gap-0.5 tabular-nums ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

DateInputGroupInput.displayName = 'HeroUI.DateInputGroup.Input';

const DEFAULT_SEGMENTS = {
  month: { placeholder: 'MM', maxLength: 2, min: 1, max: 12, initial: '12' },
  day: { placeholder: 'DD', maxLength: 2, min: 1, max: 31, initial: '29' },
  year: { placeholder: 'YYYY', maxLength: 4, min: 1900, max: 2100, initial: '2026' },
  hour: { placeholder: 'HH', maxLength: 2, min: 0, max: 23, initial: '09' },
  minute: { placeholder: 'MM', maxLength: 2, min: 0, max: 59, initial: '30' },
};

export function DateInputGroupSegment({
  type = 'month',
  value: controlledValue,
  defaultValue,
  onChange,
  className = '',
  'aria-label': ariaLabel,
  ...props
}) {
  const ctx = useContext(DateInputGroupContext);
  const spec = DEFAULT_SEGMENTS[type] || DEFAULT_SEGMENTS.day;
  const [internal, setInternal] = useState(defaultValue ?? spec.initial);
  const value = controlledValue !== undefined ? controlledValue : internal;

  const handleChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, spec.maxLength);
    if (controlledValue === undefined) setInternal(digits);
    onChange?.(digits);
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      aria-label={ariaLabel || type}
      disabled={ctx.isDisabled}
      placeholder={spec.placeholder}
      value={value}
      onChange={handleChange}
      data-slot="date-input-group-segment"
      style={{ width: `${spec.maxLength + 0.6}ch` }}
      className={`rounded px-0.5 text-center text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:bg-[var(--component-accent,#007AFF)] focus:text-[var(--text-inverse)] focus:outline-none ${className}`.trim()}
      {...props}
    />
  );
}

DateInputGroupSegment.displayName = 'HeroUI.DateInputGroup.Segment';

export function DateInputGroupSuffix({ children, className = '', ...props }) {
  return (
    <div
      data-slot="date-input-group-suffix"
      className={`flex shrink-0 items-center text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

DateInputGroupSuffix.displayName = 'HeroUI.DateInputGroup.Suffix';

const HeroUiDateInputGroup = Object.assign(DateInputGroupRoot, {
  Prefix: DateInputGroupPrefix,
  Input: DateInputGroupInput,
  InputContainer: DateInputGroupInputContainer,
  Segment: DateInputGroupSegment,
  Suffix: DateInputGroupSuffix,
});

export default HeroUiDateInputGroup;
