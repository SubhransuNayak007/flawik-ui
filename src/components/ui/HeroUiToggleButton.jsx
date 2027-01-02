import React, { createContext, useContext, useState } from "react";

export const ToggleButtonGroupContext = createContext({
  size: "md",
  isDisabled: false,
  isDetached: false,
  selectedKeys: null,
  onToggleKey: null,
});

const SIZE_CLASSES = {
  sm: "h-8 px-2.5 text-xs",
  md: "h-9 px-3.5 text-sm",
  lg: "h-10 px-4 text-sm",
};

const ICON_SIZE_CLASSES = {
  sm: "h-8 w-8 p-0",
  md: "h-9 w-9 p-0",
  lg: "h-10 w-10 p-0",
};

/**
 * HeroUI-inspired ToggleButton component.
 */
export function HeroUiToggleButton({
  children,
  id,
  isSelected: controlledSelected,
  defaultSelected = false,
  onChange,
  isDisabled: disabledProp = false,
  isIconOnly = false,
  fullWidth = false,
  size: sizeProp,
  variant = "default",
  className = "",
  ...rest
}) {
  const group = useContext(ToggleButtonGroupContext);
  const [innerSelected, setInnerSelected] = useState(defaultSelected);
  const isDisabled = disabledProp || group.isDisabled;
  const size = sizeProp ?? group.size ?? "md";

  const isInGroup = group.selectedKeys != null && id != null;
  const isSelected =
    controlledSelected !== undefined
      ? controlledSelected
      : isInGroup
        ? group.selectedKeys.has(id)
        : innerSelected;

  const handleClick = (e) => {
    if (isDisabled) return;
    if (isInGroup && group.onToggleKey) {
      group.onToggleKey(id);
    } else if (controlledSelected === undefined) {
      setInnerSelected(!isSelected);
    }
    onChange?.(!isSelected);
    rest.onClick?.(e);
  };

  const sizeClass = isIconOnly
    ? (ICON_SIZE_CLASSES[size] ?? ICON_SIZE_CLASSES.md)
    : (SIZE_CLASSES[size] ?? SIZE_CLASSES.md);

  const stateClass = isSelected
    ? "border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-[var(--text-inverse)]"
    : variant === "ghost"
      ? "border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]"
      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)]";

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      disabled={isDisabled}
      data-slot="toggle-button"
      data-selected={isSelected || undefined}
      onClick={handleClick}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-50 ${
        fullWidth ? "w-full" : ""
      } ${sizeClass} ${stateClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}

HeroUiToggleButton.displayName = "HeroUiToggleButton";

export default HeroUiToggleButton;
