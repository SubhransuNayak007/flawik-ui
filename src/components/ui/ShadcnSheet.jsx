import * as React from "react";
import { createPortal } from "react-dom";
import { XIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const SheetContext = React.createContext(null);

function useSheetContext() {
  const ctx = React.useContext(SheetContext);
  if (!ctx) throw new Error("Sheet components must be used within <Sheet>.");
  return ctx;
}

export function Sheet({ open: openProp, defaultOpen = false, onOpenChange, children }) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;
  const titleId = React.useId();
  const descriptionId = React.useId();
  const triggerRef = React.useRef(null);

  const setOpen = React.useCallback(
    (next) => {
      const val = typeof next === "function" ? next(open) : next;
      if (!isControlled) setUncontrolledOpen(val);
      onOpenChange?.(val);
    },
    [isControlled, onOpenChange, open]
  );

  return (
    <SheetContext.Provider value={{ open, setOpen, titleId, descriptionId, triggerRef }}>
      <div data-slot="sheet" className="contents">
        {children}
      </div>
    </SheetContext.Provider>
  );
}

export function SheetTrigger({ asChild = false, onClick, className, children, ...props }) {
  const { open, setOpen, triggerRef } = useSheetContext();

  const handleClick = (e) => {
    onClick?.(e);
    if (!e.defaultPrevented) setOpen(true);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ref: triggerRef,
      "data-slot": "sheet-trigger",
      "aria-haspopup": "dialog",
      "aria-expanded": open,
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
      data-slot="sheet-trigger"
      aria-haspopup="dialog"
      aria-expanded={open}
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

export function SheetClose({ asChild = false, onClick, className, children, ...props }) {
  const { setOpen } = useSheetContext();

  const handleClick = (e) => {
    onClick?.(e);
    if (!e.defaultPrevented) setOpen(false);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "sheet-close",
      onClick: (e) => {
        children.props.onClick?.(e);
        handleClick(e);
      },
      ...props,
    });
  }

  return (
    <button
      type="button"
      data-slot="sheet-close"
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

export function SheetPortal({ children }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted || typeof document === "undefined") return null;
  return createPortal(children, document.body);
}

export function SheetOverlay({ className, ...props }) {
  const { setOpen } = useSheetContext();
  return (
    <div
      data-slot="sheet-overlay"
      aria-hidden="true"
      onClick={() => setOpen(false)}
      className={cn("fixed inset-0 z-50 bg-black/50", className)}
      {...props}
    />
  );
}

const sideClasses = {
  right: "inset-y-0 right-0 h-full w-3/4 border-l border-[var(--border,#E5E5E5)] sm:max-w-sm",
  left: "inset-y-0 left-0 h-full w-3/4 border-r border-[var(--border,#E5E5E5)] sm:max-w-sm",
  top: "inset-x-0 top-0 h-auto border-b border-[var(--border,#E5E5E5)]",
  bottom: "inset-x-0 bottom-0 h-auto border-t border-[var(--border,#E5E5E5)]",
};

export function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}) {
  const { open, setOpen, titleId, descriptionId, triggerRef } = useSheetContext();
  const contentRef = React.useRef(null);

  React.useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const el = contentRef.current;
    const first = el?.querySelector(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    (first || el)?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [open, setOpen, triggerRef]);

  if (!open) return null;

  return (
    <SheetPortal>
      <SheetOverlay />
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        data-slot="sheet-content"
        data-state="open"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col gap-4 bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)] shadow-lg outline-none",
          sideClasses[side] || sideClasses.right,
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <button
            type="button"
            data-slot="sheet-close"
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 inline-flex size-7 items-center justify-center rounded-sm text-[var(--text-secondary,#525252)] opacity-80 transition-opacity hover:bg-[var(--sunken,#F5F5F5)] hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            <XIcon className="size-4" />
            <span className="sr-only">Close</span>
          </button>
        )}
      </div>
    </SheetPortal>
  );
}

export function SheetHeader({ className, ...props }) {
  return <div data-slot="sheet-header" className={cn("flex flex-col gap-1.5 p-4", className)} {...props} />;
}

export function SheetFooter({ className, ...props }) {
  return <div data-slot="sheet-footer" className={cn("mt-auto flex flex-col gap-2 p-4", className)} {...props} />;
}

export function SheetTitle({ className, ...props }) {
  const { titleId } = useSheetContext();
  return (
    <h2
      id={titleId}
      data-slot="sheet-title"
      className={cn("text-base font-semibold text-[var(--text-primary,#0A0A0A)]", className)}
      {...props}
    />
  );
}

export function SheetDescription({ className, ...props }) {
  const { descriptionId } = useSheetContext();
  return (
    <p
      id={descriptionId}
      data-slot="sheet-description"
      className={cn("text-sm text-[var(--text-secondary,#525252)]", className)}
      {...props}
    />
  );
}

export default Sheet;
