import React from "react";

/**
 * HeroUI-inspired Toolbar container.
 */
export function HeroUiToolbar({
  children,
  orientation = "horizontal",
  isAttached = false,
  className = "",
  ...props
}) {
  const isVertical = orientation === "vertical";
  const layoutClass = isVertical
    ? "flex-col items-stretch gap-1.5"
    : "inline-flex flex-row items-center gap-1.5";
  const surfaceClass = isAttached
    ? "rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-sm"
    : "";

  return (
    <div
      role="toolbar"
      aria-orientation={orientation}
      data-slot="toolbar"
      data-orientation={orientation}
      className={`flex ${layoutClass} ${surfaceClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

HeroUiToolbar.displayName = "HeroUiToolbar";

export default HeroUiToolbar;
