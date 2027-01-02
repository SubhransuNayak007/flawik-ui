import React, { createContext, useContext } from "react";

export const ButtonGroupContext = createContext({});

const SIZE_CLASSES = {
  sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
  md: "h-10 px-4 text-sm rounded-xl gap-2",
  lg: "h-11 px-5 text-sm rounded-xl gap-2",
};

const ICON_SIZE_CLASSES = {
  sm: "h-8 w-8 rounded-lg p-0",
  md: "h-10 w-10 rounded-xl p-0",
  lg: "h-11 w-11 rounded-xl p-0",
};

const VARIANT_CLASSES = {
  primary:
    "bg-[var(--component-accent-fill,#0071EB)] text-[var(--text-inverse)] hover:opacity-90 border border-transparent",
  secondary:
    "bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border)] hover:bg-[var(--sunken)]",
  tertiary:
    "bg-[var(--sunken)] text-[var(--text-primary)] border border-transparent hover:bg-[var(--border)]",
  outline:
    "bg-transparent text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--sunken)]",
  ghost:
    "bg-transparent text-[var(--text-primary)] border border-transparent hover:bg-[var(--sunken)]",
  danger:
    "bg-[var(--accent)] text-[var(--accent-contrast)] border border-transparent hover:opacity-90",
};

export function HeroUiButton({
  children,
  className = "",
  variant,
  size,
  isDisabled,
  disabled,
  fullWidth,
  isIconOnly = false,
  onPress,
  onClick,
  type = "button",
  ...props
}) {
  const group = useContext(ButtonGroupContext);
  const finalVariant = variant ?? group.variant ?? "primary";
  const finalSize = size ?? group.size ?? "md";
  const finalDisabled = Boolean(isDisabled ?? disabled ?? group.isDisabled);
  const finalFullWidth = Boolean(fullWidth ?? group.fullWidth);

  const sizeClass = isIconOnly
    ? (ICON_SIZE_CLASSES[finalSize] ?? ICON_SIZE_CLASSES.md)
    : (SIZE_CLASSES[finalSize] ?? SIZE_CLASSES.md);
  const variantClass = VARIANT_CLASSES[finalVariant] ?? VARIANT_CLASSES.primary;

  return (
    <button
      type={type}
      disabled={finalDisabled}
      data-slot="button"
      data-variant={finalVariant}
      data-size={finalSize}
      onClick={(e) => {
        onClick?.(e);
        onPress?.(e);
      }}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${variantClass} ${finalFullWidth ? "w-full" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

export default HeroUiButton;
