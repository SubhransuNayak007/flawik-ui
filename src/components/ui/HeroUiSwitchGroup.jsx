import React from "react";

/**
 * HeroUI-inspired SwitchGroup layout container.
 */
export function HeroUiSwitchGroup({
  children,
  orientation = "vertical",
  className = "",
  ...props
}) {
  const layoutClass =
    orientation === "horizontal"
      ? "flex flex-row flex-wrap items-center gap-4"
      : "flex flex-col gap-3";

  return (
    <div
      role="group"
      data-slot="switch-group"
      data-orientation={orientation}
      className={`w-full ${className}`.trim()}
      {...props}
    >
      <div data-slot="switch-group-items" className={layoutClass}>
        {children}
      </div>
    </div>
  );
}

HeroUiSwitchGroup.displayName = "HeroUiSwitchGroup";

export default HeroUiSwitchGroup;
