import React from "react";
import { X } from "lucide-react";

const VARIANT_CLASSES = {
  default:
    "bg-[var(--sunken)] text-[var(--text-secondary)] hover:bg-[var(--border)] hover:text-[var(--text-primary)]",
  ghost:
    "bg-transparent text-[var(--text-subtle)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]",
};

export function HeroUiCloseButton({
  className = "",
  variant = "default",
  "aria-label": ariaLabel = "Close",
  children,
  onPress,
  onClick,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default;

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      data-slot="close-button"
      onClick={(e) => {
        onClick?.(e);
        onPress?.(e);
      }}
      className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-45 ${variantClass} ${className}`.trim()}
      {...props}
    >
      {children ?? <X className="h-4 w-4" data-slot="close-button-icon" aria-hidden="true" />}
    </button>
  );
}

export default HeroUiCloseButton;
