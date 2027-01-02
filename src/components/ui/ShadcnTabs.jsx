import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const TabsContext = React.createContext(null);

function useTabsContext() {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error("Tabs components must be used within <Tabs>.");
  return ctx;
}

export function Tabs({
  className,
  orientation = "horizontal",
  value: valueProp,
  defaultValue = "",
  onValueChange,
  children,
  ...props
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const value = valueProp !== undefined ? valueProp : uncontrolled;
  const baseId = React.useId();

  const select = React.useCallback(
    (next) => {
      if (valueProp === undefined) setUncontrolled(next);
      onValueChange?.(next);
    },
    [onValueChange, valueProp]
  );

  return (
    <TabsContext.Provider value={{ value, select, orientation, baseId }}>
      <div
        data-slot="tabs"
        data-orientation={orientation}
        className={cn(
          "flex gap-2",
          orientation === "vertical" ? "flex-row" : "flex-col",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export function TabsList({ className, variant = "default", ...props }) {
  const { orientation } = useTabsContext();
  const listRef = React.useRef(null);

  const handleKeyDown = (e) => {
    const keys =
      orientation === "vertical"
        ? ["ArrowDown", "ArrowUp", "Home", "End"]
        : ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    const tabs = Array.from(
      listRef.current?.querySelectorAll('[role="tab"]:not([disabled])') || []
    );
    if (tabs.length === 0) return;
    const index = tabs.indexOf(document.activeElement);
    if (index === -1) return;
    e.preventDefault();
    let nextIdx = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIdx = (index + 1) % tabs.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIdx = (index - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = tabs.length - 1;
    }
    tabs[nextIdx].focus();
    tabs[nextIdx].click();
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-orientation={orientation}
      data-slot="tabs-list"
      data-variant={variant}
      onKeyDown={handleKeyDown}
      className={cn(
        "inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-[var(--text-secondary,#525252)]",
        orientation === "vertical" ? "flex-col" : "h-9 flex-row",
        variant === "line" ? "gap-1 rounded-none bg-transparent border-b border-[var(--border,#E5E5E5)]" : "bg-[var(--sunken,#F5F5F5)]",
        className
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  value,
  disabled = false,
  onClick,
  ...props
}) {
  const { value: activeValue, select, baseId } = useTabsContext();
  const active = activeValue === value;

  return (
    <button
      id={`${baseId}-tab-${value}`}
      type="button"
      role="tab"
      aria-selected={active}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={active ? 0 : -1}
      disabled={disabled}
      data-slot="tabs-trigger"
      data-state={active ? "active" : "inactive"}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && !disabled) select(value);
      }}
      className={cn(
        "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-3 py-1 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50",
        active
          ? "bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)] shadow-xs"
          : "text-[var(--text-secondary,#525252)] hover:text-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, value, ...props }) {
  const { value: activeValue, baseId } = useTabsContext();
  if (activeValue !== value) return null;

  return (
    <div
      id={`${baseId}-panel-${value}`}
      role="tabpanel"
      aria-labelledby={`${baseId}-tab-${value}`}
      tabIndex={0}
      data-slot="tabs-content"
      data-state="active"
      className={cn("flex-1 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]", className)}
      {...props}
    />
  );
}

export default Tabs;
