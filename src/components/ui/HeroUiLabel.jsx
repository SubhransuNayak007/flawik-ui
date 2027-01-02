import React from "react";

export function HeroUiLabel({
  children,
  className = "",
  isDisabled = false,
  isInvalid = false,
  isRequired = false,
  htmlFor,
  ...rest
}) {
  return (
    <label
      htmlFor={htmlFor}
      data-slot="label"
      data-disabled={isDisabled ? "true" : undefined}
      data-invalid={isInvalid ? "true" : undefined}
      data-required={isRequired ? "true" : undefined}
      className={`inline-flex items-center gap-1 text-sm font-semibold text-[var(--text-primary)] select-none ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${isInvalid ? "underline decoration-[var(--text-primary)] underline-offset-4" : ""} ${className}`.trim()}
      {...rest}
    >
      {children}
      {isRequired ? (
        <span aria-hidden="true" className="text-[var(--component-accent,#007AFF)]">
          *
        </span>
      ) : null}
    </label>
  );
}

export default HeroUiLabel;
