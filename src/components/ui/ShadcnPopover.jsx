import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const PopoverContext = React.createContext(null);

function usePopoverContext() {
  const ctx = React.useContext(PopoverContext);
  if (!ctx) throw new Error("Popover components must be used within <Popover>.");
  return ctx;
}

export function Popover({ open: openProp, defaultOpen = false, onOpenChange, children }) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;
  const triggerRef = React.useRef(null);
  const contentRef = React.useRef(null);
  const contentId = React.useId();

  const setOpen = React.useCallback(
    (next) => {
      const value = typeof next === "function" ? next(open) : next;
      if (!isControlled) setUncontrolledOpen(value);
      onOpenChange?.(value);
    },
    [isControlled, onOpenChange, open]
  );

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (
        contentRef.current?.contains(e.target) ||
        triggerRef.current?.contains(e.target)
      ) {
        return;
      }
      setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, setOpen]);

  return (
    <PopoverContext.Provider value={{ open, setOpen, triggerRef, contentRef, contentId }}>
      <div data-slot="popover" className="relative inline-flex">
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

export function PopoverTrigger({ asChild = false, onClick, className, children, ...props }) {
  const { open, setOpen, triggerRef, contentId } = usePopoverContext();

  const handleClick = (e) => {
    onClick?.(e);
    if (!e.defaultPrevented) setOpen((prev) => !prev);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ref: triggerRef,
      "data-slot": "popover-trigger",
      "aria-expanded": open,
      "aria-controls": contentId,
      "aria-haspopup": "dialog",
      onClick: (e) => {
        children.props.onClick?.(e);
        handleClick(e);
      },
      ...props,
    });
  }

  return (
    <button
      ref={triggerRef}
      type="button"
      data-slot="popover-trigger"
      data-state={open ? "open" : "closed"}
      aria-expanded={open}
      aria-controls={contentId}
      aria-haspopup="dialog"
      onClick={handleClick}
      className={cn(
        "inline-flex h-9 items-center justify-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-4 text-sm font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function PopoverAnchor({ className, children, ...props }) {
  return (
    <div data-slot="popover-anchor" className={cn("inline-flex", className)} {...props}>
      {children}
    </div>
  );
}

export function PopoverContent({
  className,
  align = "center",
  side = "bottom",
  sideOffset = 8,
  style,
  children,
  ...props
}) {
  const { open, contentRef, contentId } = usePopoverContext();
  if (!open) return null;

  const sideClass =
    side === "top"
      ? "bottom-full mb-0"
      : side === "left"
        ? "right-full mr-0"
        : side === "right"
          ? "left-full ml-0"
          : "top-full mt-0";

  const alignClass =
    side === "top" || side === "bottom"
      ? align === "start"
        ? "left-0"
        : align === "end"
          ? "right-0"
          : "left-1/2 -translate-x-1/2"
      : align === "start"
        ? "top-0"
        : align === "end"
          ? "bottom-0"
          : "top-1/2 -translate-y-1/2";

  const offsetStyle =
    side === "top"
      ? { marginBottom: sideOffset }
      : side === "left"
        ? { marginRight: sideOffset }
        : side === "right"
          ? { marginLeft: sideOffset }
          : { marginTop: sideOffset };

  return (
    <div
      ref={contentRef}
      id={contentId}
      role="dialog"
      data-slot="popover-content"
      data-state="open"
      data-side={side}
      style={{ ...offsetStyle, ...style }}
      className={cn(
        "absolute z-50 w-72 rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-4 text-[var(--text-primary,#0A0A0A)] shadow-md outline-none",
        sideClass,
        alignClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function PopoverHeader({ className, ...props }) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-1 text-sm", className)}
      {...props}
    />
  );
}

export function PopoverTitle({ className, ...props }) {
  return (
    <div
      data-slot="popover-title"
      className={cn("font-semibold text-[var(--text-primary,#0A0A0A)]", className)}
      {...props}
    />
  );
}

export function PopoverDescription({ className, ...props }) {
  return (
    <p
      data-slot="popover-description"
      className={cn("text-sm text-[var(--text-secondary,#525252)]", className)}
      {...props}
    />
  );
}

export default Popover;
