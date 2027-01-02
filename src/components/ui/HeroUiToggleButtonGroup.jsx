import React, { useMemo, useState } from "react";
import { ToggleButtonGroupContext } from "./HeroUiToggleButton";

function ToggleButtonGroupRoot({
  children,
  orientation = "horizontal",
  selectionMode = "single",
  selectedKeys: controlledSelected,
  defaultSelectedKeys = [],
  onSelectionChange,
  size = "md",
  isDetached = false,
  isDisabled = false,
  fullWidth = false,
  className = "",
  ...rest
}) {
  const [innerKeys, setInnerKeys] = useState(() => new Set(defaultSelectedKeys));
  const selectedKeys = useMemo(
    () => (controlledSelected !== undefined ? new Set(controlledSelected) : innerKeys),
    [controlledSelected, innerKeys],
  );

  const onToggleKey = (key) => {
    const next = new Set(selectionMode === "single" ? [] : selectedKeys);
    if (selectedKeys.has(key)) next.delete(key);
    else next.add(key);
    if (controlledSelected === undefined) setInnerKeys(next);
    onSelectionChange?.(next);
  };

  const ctx = useMemo(
    () => ({ size, isDisabled, isDetached, selectedKeys, onToggleKey }),
    [size, isDisabled, isDetached, selectedKeys],
  );

  const layoutClass =
    orientation === "vertical"
      ? `flex flex-col ${isDetached ? "gap-1.5" : "gap-1 rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-1"}`
      : `inline-flex flex-row ${isDetached ? "gap-1.5" : "gap-1 rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-1"}`;

  return (
    <ToggleButtonGroupContext.Provider value={ctx}>
      <div
        role="group"
        data-slot="toggle-button-group"
        data-orientation={orientation}
        className={`${fullWidth ? "w-full flex" : ""} ${layoutClass} ${className}`.trim()}
        {...rest}
      >
        {children}
      </div>
    </ToggleButtonGroupContext.Provider>
  );
}

function ToggleButtonGroupSeparator({ className = "", ...props }) {
  return (
    <span
      aria-hidden="true"
      data-slot="toggle-button-group-separator"
      className={`mx-0.5 h-5 w-px self-center bg-[var(--border)] ${className}`.trim()}
      {...props}
    />
  );
}

export const HeroUiToggleButtonGroup = Object.assign(ToggleButtonGroupRoot, {
  Separator: ToggleButtonGroupSeparator,
});

export default HeroUiToggleButtonGroup;
