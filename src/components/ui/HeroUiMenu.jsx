import React, { createContext, useContext, useMemo, useState } from "react";

export const HeroUiMenuContext = createContext({
  selectedKeys: new Set(),
  toggleKey: () => {},
  selectionMode: "none",
  onAction: undefined,
});

export function HeroUiMenu({
  children,
  className = "",
  selectionMode = "none",
  selectedKeys: controlledKeys,
  defaultSelectedKeys,
  onSelectionChange,
  onAction,
  "aria-label": ariaLabel = "Menu",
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
      if (selectionMode === "multiple") next.delete(key);
    } else {
      next.add(key);
    }
    if (controlledKeys === undefined) {
      setInternalKeys(next);
    }
    onSelectionChange?.(next);
  };

  const contextValue = useMemo(
    () => ({ selectedKeys, toggleKey, selectionMode, onAction }),
    [selectedKeys, selectionMode, onAction]
  );

  return (
    <HeroUiMenuContext.Provider value={contextValue}>
      <div
        role="menu"
        aria-label={ariaLabel}
        data-slot="menu"
        className={`flex w-full min-w-[200px] flex-col gap-0.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-[var(--shadow-sm)] ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </HeroUiMenuContext.Provider>
  );
}

export function useHeroUiMenu() {
  return useContext(HeroUiMenuContext);
}

export default HeroUiMenu;
