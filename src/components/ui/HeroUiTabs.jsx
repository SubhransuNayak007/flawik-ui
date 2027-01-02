import React, { createContext, useContext, useId, useMemo, useState } from "react";

const TabsContext = createContext({
  selectedKey: "",
  selectKey: () => {},
  variant: "primary",
  orientation: "horizontal",
  baseId: "",
});

function TabsRoot({
  children,
  selectedKey: controlledKey,
  defaultSelectedKey = "",
  onSelectionChange,
  variant = "primary",
  orientation = "horizontal",
  className = "",
  ...props
}) {
  const baseId = useId();
  const [innerKey, setInnerKey] = useState(defaultSelectedKey);
  const selectedKey = controlledKey !== undefined ? controlledKey : innerKey;

  const selectKey = (key) => {
    if (controlledKey === undefined) setInnerKey(key);
    onSelectionChange?.(key);
  };

  const ctx = useMemo(
    () => ({ selectedKey, selectKey, variant, orientation, baseId }),
    [selectedKey, variant, orientation, baseId],
  );

  return (
    <TabsContext.Provider value={ctx}>
      <div
        data-slot="tabs"
        data-orientation={orientation}
        data-variant={variant}
        className={`flex w-full ${
          orientation === "vertical" ? "flex-row gap-4" : "flex-col gap-3"
        } ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

function TabList({ children, className = "", ...props }) {
  const { orientation, variant } = useContext(TabsContext);
  const isVertical = orientation === "vertical";
  const surfaceClass =
    variant === "secondary"
      ? "border-b border-[var(--border)]"
      : "rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1";

  return (
    <div
      role="tablist"
      aria-orientation={orientation}
      data-slot="tabs-list"
      className={`flex ${isVertical ? "flex-col gap-1" : "flex-row gap-1"} ${surfaceClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function Tab({ id, children, isDisabled = false, className = "", ...props }) {
  const { selectedKey, selectKey, variant, baseId } = useContext(TabsContext);
  const isSelected = selectedKey === id;

  const styleClass = isSelected
    ? variant === "secondary"
      ? "border-b-2 border-[var(--component-accent,#007AFF)] text-[var(--text-primary)]"
      : "bg-[var(--bg)] text-[var(--text-primary)] shadow-sm"
    : variant === "secondary"
      ? "border-b-2 border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]";

  return (
    <button
      id={`${baseId}-tab-${id}`}
      type="button"
      role="tab"
      aria-selected={isSelected}
      aria-controls={`${baseId}-panel-${id}`}
      disabled={isDisabled}
      data-slot="tabs-tab"
      data-selected={isSelected || undefined}
      onClick={() => !isDisabled && selectKey(id)}
      className={`inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-50 ${styleClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

function TabPanel({ id, children, className = "", ...props }) {
  const { selectedKey, baseId } = useContext(TabsContext);
  if (selectedKey !== id) return null;

  return (
    <div
      id={`${baseId}-panel-${id}`}
      role="tabpanel"
      aria-labelledby={`${baseId}-tab-${id}`}
      data-slot="tabs-panel"
      className={`text-sm text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export const HeroUiTabs = Object.assign(TabsRoot, {
  List: TabList,
  Tab,
  Panel: TabPanel,
});

export default HeroUiTabs;
