import React from "react";

const VARIANT_CLASSES = {
  default: "bg-[var(--border)]",
  secondary: "bg-[var(--border-strong)]",
  tertiary: "bg-[var(--text-primary)]/20",
};

/**
 * HeroUI-inspired Separator component.
 * Renders a semantic or decorative divider in horizontal or vertical orientation.
 */
export function HeroUiSeparator({
  orientation = "horizontal",
  variant = "default",
  isDecorative = false,
  elementType,
  className = "",
  ...props
}) {
  const isVertical = orientation === "vertical";
  const Tag = elementType ?? (isVertical ? "div" : "hr");
  const colorClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default;
  const sizeClass = isVertical ? "h-full w-px shrink-0 self-stretch" : "h-px w-full border-0";

  const a11yProps = isDecorative
    ? { role: "presentation", "aria-hidden": true }
    : {
        role: "separator",
        "aria-orientation": orientation,
      };

  return (
    <Tag
      data-slot="separator"
      data-orientation={orientation}
      data-variant={variant}
      className={`${sizeClass} ${colorClass} ${className}`.trim()}
      {...a11yProps}
      {...props}
    />
  );
}

HeroUiSeparator.displayName = "HeroUiSeparator";

export default HeroUiSeparator;
