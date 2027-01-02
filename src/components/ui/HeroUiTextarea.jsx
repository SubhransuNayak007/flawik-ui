import React, { useContext } from "react";
import { TextFieldContext } from "./HeroUiTextField";

const VARIANT_CLASSES = {
  primary:
    "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] hover:border-[var(--border-strong)]",
  secondary:
    "border border-transparent bg-[var(--sunken)] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] hover:border-[var(--border)]",
};

/**
 * HeroUI-inspired Textarea component.
 * Automatically inherits variant/id/state when placed inside HeroUiTextField.
 */
export function HeroUiTextarea({
  variant,
  fullWidth,
  rows = 3,
  className = "",
  disabled,
  ...rest
}) {
  const tf = useContext(TextFieldContext);
  const resolvedVariant = variant ?? tf?.variant ?? "primary";
  const resolvedFullWidth = fullWidth ?? tf?.fullWidth ?? false;
  const resolvedDisabled = disabled ?? tf?.isDisabled ?? false;
  const variantClass = VARIANT_CLASSES[resolvedVariant] ?? VARIANT_CLASSES.primary;

  return (
    <textarea
      id={rest.id ?? tf?.inputId}
      rows={rows}
      disabled={resolvedDisabled}
      aria-invalid={tf?.isInvalid || undefined}
      data-slot="textarea"
      data-variant={resolvedVariant}
      className={`min-h-[84px] resize-y rounded-xl px-3 py-2 text-sm leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-50 ${
        resolvedFullWidth ? "w-full" : "w-72"
      } ${tf?.isInvalid ? "border-[var(--text-primary)]" : ""} ${variantClass} ${className}`.trim()}
      {...rest}
    />
  );
}

HeroUiTextarea.displayName = "HeroUiTextarea";

export default HeroUiTextarea;
