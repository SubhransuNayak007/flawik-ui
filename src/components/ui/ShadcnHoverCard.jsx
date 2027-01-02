import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const HoverCardContext = React.createContext(null);

export function HoverCard({ openDelay = 200, closeDelay = 150, open: openProp, onOpenChange, children }) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;
  const openTimer = React.useRef(null);
  const closeTimer = React.useRef(null);

  const setOpen = React.useCallback(
    (next) => {
      if (!isControlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const clearTimers = () => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
  };

  const handleOpen = () => {
    clearTimers();
    openTimer.current = setTimeout(() => setOpen(true), openDelay);
  };

  const handleClose = () => {
    clearTimers();
    closeTimer.current = setTimeout(() => setOpen(false), closeDelay);
  };

  React.useEffect(() => clearTimers, []);

  return (
    <HoverCardContext.Provider value={{ open, handleOpen, handleClose }}>
      <div
        data-slot="hover-card"
        className="relative inline-block"
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
        onFocus={handleOpen}
        onBlur={handleClose}
      >
        {children}
      </div>
    </HoverCardContext.Provider>
  );
}

export function HoverCardTrigger({ asChild = false, className, children, ...props }) {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { "data-slot": "hover-card-trigger", ...props });
  }
  return (
    <button
      type="button"
      data-slot="hover-card-trigger"
      className={cn(
        "inline-flex items-center text-sm font-semibold text-[var(--text-primary,#0A0A0A)] underline decoration-[var(--border-strong,#D4D4D4)] underline-offset-4 hover:decoration-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function HoverCardContent({
  className,
  align = "center",
  sideOffset = 8,
  style,
  children,
  ...props
}) {
  const ctx = React.useContext(HoverCardContext);
  if (!ctx?.open) return null;

  const alignClass =
    align === "end" ? "right-0" : align === "start" ? "left-0" : "left-1/2 -translate-x-1/2";

  return (
    <div
      data-slot="hover-card-content"
      style={{ marginTop: sideOffset, ...style }}
      className={cn(
        "absolute top-full z-50 w-64 rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-4 text-left text-[var(--text-primary,#0A0A0A)] shadow-md",
        alignClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default HoverCard;
