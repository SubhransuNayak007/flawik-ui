import React from "react";

const SIZE_CLASSES = {
  sm: "min-w-4 h-4 px-1 text-[10px]",
  md: "min-w-5 h-5 px-1.5 text-[11px]",
  lg: "min-w-6 h-6 px-2 text-xs",
};

const PLACEMENT_CLASSES = {
  "top-right": "right-0 top-0 -translate-y-1/3 translate-x-1/3",
  "top-left": "left-0 top-0 -translate-y-1/3 -translate-x-1/3",
  "bottom-right": "bottom-0 right-0 translate-y-1/3 translate-x-1/3",
  "bottom-left": "bottom-0 left-0 translate-y-1/3 -translate-x-1/3",
};

const COLOR_CLASSES = {
  default: "bg-[var(--accent)] text-[var(--accent-contrast)]",
  accent: "bg-[var(--component-accent-fill,#0071EB)] text-[var(--text-inverse)]",
  success: "bg-[var(--accent)] text-[var(--accent-contrast)]",
  warning: "bg-[var(--sunken)] text-[var(--text-primary)] border border-[var(--border-strong)]",
  danger: "bg-[var(--accent)] text-[var(--accent-contrast)]",
};

function BadgeAnchor({ children, className = "", ...props }) {
  return (
    <span
      data-slot="badge-anchor"
      className={`relative inline-flex shrink-0 ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}

function BadgeLabel({ children, className = "", ...props }) {
  return (
    <span data-slot="badge-label" className={`leading-none ${className}`.trim()} {...props}>
      {children}
    </span>
  );
}

function BadgeRoot({
  children,
  className = "",
  color = "accent",
  size = "md",
  placement = "top-right",
  variant = "primary",
  ...props
}) {
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;
  const placementClass = placement ? (PLACEMENT_CLASSES[placement] ?? PLACEMENT_CLASSES["top-right"]) : "";
  const colorClass =
    variant === "soft"
      ? "bg-[var(--component-accent,#007AFF)]/15 text-[var(--component-accent,#007AFF)]"
      : variant === "secondary"
        ? "bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border)]"
        : (COLOR_CLASSES[color] ?? COLOR_CLASSES.accent);

  const isPositioned = Boolean(placement);

  return (
    <span
      data-slot="badge"
      data-color={color}
      data-variant={variant}
      data-size={size}
      className={`${isPositioned ? `absolute z-10 ${placementClass}` : "relative"} inline-flex items-center justify-center rounded-full font-semibold ring-2 ring-[var(--surface)] ${sizeClass} ${colorClass} ${className}`.trim()}
      {...props}
    >
      {typeof children === "string" || typeof children === "number" ? (
        <BadgeLabel>{children}</BadgeLabel>
      ) : (
        children
      )}
    </span>
  );
}

export const HeroUiBadge = Object.assign(BadgeRoot, {
  Anchor: BadgeAnchor,
  Label: BadgeLabel,
});

export default HeroUiBadge;
