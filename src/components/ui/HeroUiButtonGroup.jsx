import React, { useMemo } from "react";
import { ButtonGroupContext } from "./HeroUiButton";

function ButtonGroupSeparator({ className = "", ...props }) {
  return (
    <span
      aria-hidden="true"
      data-slot="button-group-separator"
      className={`h-5 w-px shrink-0 bg-[var(--border)] ${className}`.trim()}
      {...props}
    />
  );
}

function ButtonGroupRoot({
  children,
  className = "",
  orientation = "horizontal",
  size = "md",
  variant = "secondary",
  isDisabled = false,
  fullWidth = false,
  ...props
}) {
  const ctx = useMemo(
    () => ({ size, variant, isDisabled, fullWidth }),
    [size, variant, isDisabled, fullWidth]
  );

  const layoutClass =
    orientation === "vertical"
      ? "inline-flex flex-col [&>button]:rounded-none [&>button:first-child]:rounded-t-xl [&>button:last-child]:rounded-b-xl [&>button+button]:border-t-0"
      : "inline-flex flex-row [&>button]:rounded-none [&>button:first-child]:rounded-l-xl [&>button:last-child]:rounded-r-xl [&>button+button]:border-l-0";

  return (
    <ButtonGroupContext.Provider value={ctx}>
      <div
        role="group"
        data-slot="button-group"
        data-orientation={orientation}
        className={`${layoutClass} ${fullWidth ? "w-full" : ""} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </ButtonGroupContext.Provider>
  );
}

export const HeroUiButtonGroup = Object.assign(ButtonGroupRoot, {
  Separator: ButtonGroupSeparator,
});

export default HeroUiButtonGroup;
