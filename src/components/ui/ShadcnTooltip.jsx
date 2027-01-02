import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const TooltipContext = React.createContext(null);

export function TooltipProvider({ delayDuration = 150, children }) {
  return (
    <TooltipDelayContext.Provider value={delayDuration}>
      {children}
    </TooltipDelayContext.Provider>
  );
}

const TooltipDelayContext = React.createContext(150);

export function Tooltip({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  delayDuration,
  children,
}) {
  const providerDelay = React.useContext(TooltipDelayContext);
  const delay = delayDuration ?? providerDelay;
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const open = openProp !== undefined ? openProp : uncontrolled;
  const timerRef = React.useRef(null);
  const tooltipId = React.useId();

  const setOpen = React.useCallback(
    (next) => {
      if (openProp === undefined) setUncontrolled(next);
      onOpenChange?.(next);
    },
    [onOpenChange, openProp]
  );

  const scheduleOpen = React.useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setOpen(true), delay);
  }, [delay, setOpen]);

  const close = React.useCallback(() => {
    clearTimeout(timerRef.current);
    setOpen(false);
  }, [setOpen]);

  React.useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <TooltipContext.Provider value={{ open, scheduleOpen, close, tooltipId }}>
      <span data-slot="tooltip" className="relative inline-flex">
        {children}
      </span>
    </TooltipContext.Provider>
  );
}

export function TooltipTrigger({
  asChild = false,
  className,
  children,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ...props
}) {
  const ctx = React.useContext(TooltipContext);
  if (!ctx) throw new Error("TooltipTrigger must be used within <Tooltip>.");

  const handlers = {
    "aria-describedby": ctx.open ? ctx.tooltipId : undefined,
    onMouseEnter: (e) => {
      onMouseEnter?.(e);
      ctx.scheduleOpen();
    },
    onMouseLeave: (e) => {
      onMouseLeave?.(e);
      ctx.close();
    },
    onFocus: (e) => {
      onFocus?.(e);
      ctx.scheduleOpen();
    },
    onBlur: (e) => {
      onBlur?.(e);
      ctx.close();
    },
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "tooltip-trigger",
      ...handlers,
      ...props,
    });
  }

  return (
    <button
      type="button"
      data-slot="tooltip-trigger"
      className={cn(
        "inline-flex h-9 items-center justify-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-4 text-sm font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...handlers}
      {...props}
    >
      {children}
    </button>
  );
}

export function TooltipContent({
  className,
  side = "top",
  sideOffset = 6,
  style,
  children,
  ...props
}) {
  const ctx = React.useContext(TooltipContext);
  if (!ctx || !ctx.open) return null;

  const sideClass =
    side === "bottom"
      ? "top-full left-1/2 -translate-x-1/2"
      : side === "left"
        ? "right-full top-1/2 -translate-y-1/2"
        : side === "right"
          ? "left-full top-1/2 -translate-y-1/2"
          : "bottom-full left-1/2 -translate-x-1/2";

  const offsetStyle =
    side === "bottom"
      ? { marginTop: sideOffset }
      : side === "left"
        ? { marginRight: sideOffset }
        : side === "right"
          ? { marginLeft: sideOffset }
          : { marginBottom: sideOffset };

  return (
    <span
      id={ctx.tooltipId}
      role="tooltip"
      data-slot="tooltip-content"
      data-state="open"
      data-side={side}
      style={{ ...offsetStyle, ...style }}
      className={cn(
        "pointer-events-none absolute z-50 w-max max-w-xs rounded-md bg-[var(--text-primary,#0A0A0A)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-inverse,#FFFFFF)] shadow-sm",
        sideClass,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export default Tooltip;
