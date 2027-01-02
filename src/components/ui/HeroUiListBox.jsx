import React, { createContext, useContext, useMemo, useState } from "react";

export const HeroUiListBoxContext = createContext({
  selectedKeys: new Set(),
  toggleKey: () => {},
  selectionMode: "single",
  variant: "default",
});

export function HeroUiListBox({
  children,
  className = "",
  variant = "default",
  selectionMode = "single",
  selectedKeys: controlledKeys,
  defaultSelectedKeys,
  onSelectionChange,
  "aria-label": ariaLabel = "List options",
  ...props
}) {
  const [internalKeys, setInternalKeys] = useState(
    () => new Set(defaultSelectedKeys ?? [])
  );

  const selectedKeys = useMemo(() => {
    if (controlledKeys !== undefined) {
      return controlledKeys instanceof Set ? controlledKeys : new Set(controlledKeys);
    }
    return internalKeys;
  }, [controlledKeys, internalKeys]);

  const toggleKey = (key) => {
    if (selectionMode === "none") return;
    const next = new Set(selectionMode === "multiple" ? selectedKeys : []);
    if (selectedKeys.has(key)) {
      if (selectionMode === "multiple") {
        next.delete(key);
      } else {
        next.delete(key);
      }
    } else {
      next.add(key);
    }
    if (controlledKeys === undefined) {
      setInternalKeys(next);
    }
    onSelectionChange?.(next);
  };

  const contextValue = useMemo(
    () => ({ selectedKeys, toggleKey, selectionMode, variant }),
    [selectedKeys, selectionMode, variant]
  );

  const surfaceClass =
    variant === "danger"
      ? "border-[var(--border-strong)] bg-[var(--surface)]"
      : "border-[var(--border)] bg-[var(--surface)]";

  return (
    <HeroUiListBoxContext.Provider value={contextValue}>
      <div
        role="listbox"
        aria-label={ariaLabel}
        aria-multiselectable={selectionMode === "multiple" ? "true" : undefined}
        data-slot="list-box"
        data-variant={variant}
        className={`flex w-full flex-col gap-0.5 rounded-2xl border p-1.5 ${surfaceClass} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </HeroUiListBoxContext.Provider>
  );
}

export function useHeroUiListBox() {
  return useContext(HeroUiListBoxContext);
}

export default HeroUiListBox;
