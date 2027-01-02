import React, { useId, useState } from "react";
import { Clock } from "lucide-react";

/**
 * HeroUI-inspired TimeField component with accessible label, description, and validation.
 */
export function HeroUiTimeField({
  label,
  description,
  errorMessage,
  value: controlledValue,
  defaultValue = "09:30",
  onChange,
  isRequired = false,
  isDisabled = false,
  isInvalid = false,
  fullWidth = false,
  className = "",
  ...props
}) {
  const id = useId();
  const [innerValue, setInnerValue] = useState(defaultValue);
  const currentValue = controlledValue !== undefined ? controlledValue : innerValue;

  const handleChange = (e) => {
    const next = e.target.value;
    if (controlledValue === undefined) setInnerValue(next);
    onChange?.(next, e);
  };

  return (
    <div
      data-slot="time-field"
      data-required={isRequired || undefined}
      data-disabled={isDisabled || undefined}
      data-invalid={isInvalid || undefined}
      className={`flex flex-col gap-1.5 ${fullWidth ? "w-full" : "w-48"} ${className}`.trim()}
    >
      {label && (
        <label htmlFor={id} className="text-xs font-semibold text-[var(--text-primary)]">
          {label}
          {isRequired && <span className="ml-0.5 text-[var(--component-accent,#007AFF)]">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        <Clock
          className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--text-subtle)]"
          aria-hidden="true"
        />
        <input
          id={id}
          type="time"
          value={currentValue}
          onChange={handleChange}
          disabled={isDisabled}
          required={isRequired}
          aria-invalid={isInvalid || undefined}
          className={`h-9 w-full rounded-xl border bg-[var(--surface)] pl-9 pr-3 text-sm tabular-nums text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-50 ${
            isInvalid ? "border-[var(--text-primary)]" : "border-[var(--border)]"
          }`}
          {...props}
        />
      </div>
      {description && !isInvalid && (
        <p className="text-xs text-[var(--text-secondary)]">{description}</p>
      )}
      {isInvalid && errorMessage && (
        <p role="alert" className="text-xs font-semibold text-[var(--text-primary)]">
          {errorMessage}
        </p>
      )}
    </div>
  );
}

HeroUiTimeField.displayName = "HeroUiTimeField";

export default HeroUiTimeField;
