import React from "react";

export function HeroUiColorField({
  children,
  className = "",
  fullWidth = false,
  isRequired = false,
  isInvalid = false,
  isDisabled = false,
  label,
  description,
  errorMessage,
  ...props
}) {
  return (
    <div
      data-slot="color-field"
      data-required={isRequired ? "true" : undefined}
      data-invalid={isInvalid ? "true" : undefined}
      data-disabled={isDisabled ? "true" : undefined}
      className={`flex flex-col gap-1.5 ${fullWidth ? "w-full" : "w-60"} ${isDisabled ? "opacity-50" : ""} ${className}`.trim()}
      {...props}
    >
      {label && (
        <label className="text-xs font-semibold text-[var(--text-primary)]">
          {label}
          {isRequired && <span className="ml-0.5 text-[var(--component-accent,#007AFF)]">*</span>}
        </label>
      )}
      {children}
      {isInvalid && errorMessage ? (
        <p className="text-xs text-[var(--text-primary)] font-semibold">{errorMessage}</p>
      ) : (
        description && <p className="text-xs text-[var(--text-subtle)]">{description}</p>
      )}
    </div>
  );
}

export default HeroUiColorField;
