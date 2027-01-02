import React from "react";

const SIZE_CLASSES = {
  sm: "h-5 px-2 text-[11px] gap-1",
  md: "h-6 px-2.5 text-xs gap-1.5",
  lg: "h-7 px-3 text-xs gap-1.5",
};

const VARIANT_CLASSES = {
  primary: "bg-[var(--component-accent-fill,#0071EB)] text-[var(--text-inverse)] border-transparent",
  secondary: "bg-[var(--sunken)] text-[var(--text-primary)] border-[var(--border)]",
  soft: "bg-[var(--component-accent,#007AFF)]/12 text-[var(--component-accent,#007AFF)] border-transparent",
  tertiary: "bg-transparent text-[var(--text-secondary)] border-[var(--border)]",
};

function ChipLabel({ children, className = "", ...props }) {
  return (
    <span data-slot="chip-label" className={`leading-none ${className}`.trim()} {...props}>
      {children}
    </span>
  );
}

function ChipRoot({
  children,
  className = "",
  color = "default",
  size = "md",
  variant = "secondary",
  ...props
}) {
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;
  const resolvedVariant =
    color === "accent" && variant === "secondary" ? "soft" : variant;
  const variantClass = VARIANT_CLASSES[resolvedVariant] ?? VARIANT_CLASSES.secondary;

  return (
    <span
      data-slot="chip"
      data-color={color}
      data-size={size}
      data-variant={variant}
      className={`inline-flex items-center justify-center rounded-full border font-semibold ${sizeClass} ${variantClass} ${className}`.trim()}
      {...props}
    >
      {typeof children === "string" || typeof children === "number" ? (
        <ChipLabel>{children}</ChipLabel>
      ) : (
        children
      )}
    </span>
  );
}

export const HeroUiChip = Object.assign(ChipRoot, {
  Label: ChipLabel,
});

export default HeroUiChip;
