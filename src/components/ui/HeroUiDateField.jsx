import React, { createContext, useContext, useId, useMemo, useState } from 'react';

const DateFieldContext = createContext({
  id: '',
  value: { year: '', month: '', day: '' },
  updateSegment: () => {},
  isDisabled: false,
  isInvalid: false,
  isRequired: false,
});

export function HeroUiDateField({
  value: controlledValue,
  defaultValue = '2026-12-29',
  onChange,
  fullWidth = false,
  isDisabled = false,
  isInvalid = false,
  isRequired = false,
  className = '',
  children,
  ...props
}) {
  const id = useId();
  const [internal, setInternal] = useState(defaultValue);
  const raw = controlledValue !== undefined ? controlledValue : internal;

  const parsed = useMemo(() => {
    const parts = (raw || '').split('-');
    return {
      year: parts[0] || '',
      month: parts[1] || '',
      day: parts[2] || '',
    };
  }, [raw]);

  const updateSegment = (part, nextVal) => {
    if (isDisabled) return;
    const updated = { ...parsed, [part]: nextVal };
    const nextIso = `${updated.year}-${updated.month}-${updated.day}`;
    if (controlledValue === undefined) setInternal(nextIso);
    onChange?.(nextIso);
  };

  const contextValue = useMemo(
    () => ({ id, value: parsed, updateSegment, isDisabled, isInvalid, isRequired }),
    [id, parsed, isDisabled, isInvalid, isRequired],
  );

  return (
    <DateFieldContext.Provider value={contextValue}>
      <div
        role="group"
        aria-disabled={isDisabled || undefined}
        aria-invalid={isInvalid || undefined}
        data-slot="date-field"
        data-required={isRequired ? 'true' : undefined}
        data-disabled={isDisabled ? 'true' : undefined}
        data-invalid={isInvalid ? 'true' : undefined}
        className={`flex flex-col gap-1.5 ${fullWidth ? 'w-full' : 'w-auto'} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </DateFieldContext.Provider>
  );
}

HeroUiDateField.displayName = 'HeroUI.DateField';

export function useDateFieldContext() {
  return useContext(DateFieldContext);
}

export default HeroUiDateField;
