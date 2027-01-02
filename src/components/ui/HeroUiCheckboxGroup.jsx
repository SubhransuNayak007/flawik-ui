import React, { useMemo, useState } from "react";
import { CheckboxGroupContext } from "./HeroUiCheckbox";

export function HeroUiCheckboxGroup({
  children,
  className = "",
  label,
  value: controlledValue,
  defaultValue = [],
  onChange,
  isDisabled = false,
  variant = "primary",
  ...props
}) {
  const [internalValues, setInternalValues] = useState(defaultValue);
  const values = controlledValue !== undefined ? controlledValue : internalValues;

  const toggleValue = (item) => {
    const next = values.includes(item)
      ? values.filter((v) => v !== item)
      : [...values, item];
    if (controlledValue === undefined) setInternalValues(next);
    onChange?.(next);
  };

  const ctx = useMemo(
    () => ({ values, toggleValue, isDisabled, variant }),
    [values, isDisabled, variant]
  );

  return (
    <CheckboxGroupContext.Provider value={ctx}>
      <div
        role="group"
        aria-label={label}
        data-slot="checkbox-group"
        className={`flex flex-col gap-2.5 ${className}`.trim()}
        {...props}
      >
        {label && (
          <span className="text-xs font-semibold text-[var(--text-secondary)]">{label}</span>
        )}
        {children}
      </div>
    </CheckboxGroupContext.Provider>
  );
}

export default HeroUiCheckboxGroup;
