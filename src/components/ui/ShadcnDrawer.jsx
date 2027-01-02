import * as React from "react";
import { createPortal } from "react-dom";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const DrawerContext = React.createContext(null);

function useDrawerContext() {
  const ctx = React.useContext(DrawerContext);
  if (!ctx) {
    throw new Error("Drawer components must be used within <Drawer>.");
  }
  return ctx;
}

export function Drawer({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  direction = "bottom",
  children,
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;
  const titleId = React.useId();
  const descriptionId = React.useId();
  const triggerRef = React.useRef(null);

  const setOpen = React.useCallback(
    (next) => {
      const value = typeof next === "function" ? next(open) : next;
      if (!isControlled) setUncontrolledOpen(value);
      onOpenChange?.(value);
    },
    [isControlled, onOpenChange, open]
  );

  return (
    <DrawerContext.Provider
      value={{ open, setOpen, direction, titleId, descriptionId, triggerRef }}
    >
      <div data-slot="drawer" data-direction={direction} className="contents">
        {children}
      </div>
    </DrawerContext.Provider>
  );
}

export function DrawerTrigger({ asChild = false, onClick, className, children, ...props }) {
  const { open, setOpen, triggerRef } = useDrawerContext();

  const handleClick = (e) => {
    onClick?.(e);
    if (!e.defaultPrevented) setOpen(true);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "drawer-trigger",
      "aria-haspopup": "dialog",
      "aria-expanded": open,
      ref: triggerRef,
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
      data-slot="drawer-trigger"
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

export function DrawerPortal({ children }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted || typeof document === "undefined") return null;
  return createPortal(children, document.body);
}

export function DrawerClose({ asChild = false, onClick, className, children, ...props }) {
  const { setOpen } = useDrawerContext();

  const handleClick = (e) => {
    onClick?.(e);
    if (!e.defaultPrevented) setOpen(false);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "drawer-close",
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
      data-slot="drawer-close"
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

export function DrawerOverlay({ className, ...props }) {
  const { setOpen } = useDrawerContext();
  return (
    <div
      data-slot="drawer-overlay"
      aria-hidden="true"
      onClick={() => setOpen(false)}
      className={cn("fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px]", className)}
      {...props}
    />
  );
}

const DIRECTION_CLASSES = {
  top: "inset-x-0 top-0 mb-24 max-h-[80vh] rounded-b-lg border-b",
  bottom: "inset-x-0 bottom-0 mt-24 max-h-[80vh] rounded-t-lg border-t",
  right: "inset-y-0 right-0 w-3/4 max-w-sm border-l",
  left: "inset-y-0 left-0 w-3/4 max-w-sm border-r",
};

export function DrawerContent({ className, children, ...props }) {
  const { open, setOpen, direction, titleId, descriptionId, triggerRef } = useDrawerContext();
  const contentRef = React.useRef(null);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    contentRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus?.();
    };
  }, [open, setOpen, triggerRef]);

  if (!open) return null;

  return (
    <DrawerPortal>
      <DrawerOverlay />
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        data-slot="drawer-content"
        data-drawer-direction={direction}
        className={cn(
          "group/drawer-content fixed z-50 flex h-auto flex-col border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)] shadow-lg outline-none",
          DIRECTION_CLASSES[direction] || DIRECTION_CLASSES.bottom,
          className
        )}
        {...props}
      >
        {direction === "bottom" && (
          <div className="mx-auto mt-4 h-1.5 w-[96px] shrink-0 rounded-full bg-[var(--border-strong,#D4D4D4)]" />
        )}
        {children}
      </div>
    </DrawerPortal>
  );
}

export function DrawerHeader({ className, ...props }) {
  return (
    <div
      data-slot="drawer-header"
      className={cn("flex flex-col gap-1 p-4 text-center md:text-left", className)}
      {...props}
    />
  );
}

export function DrawerFooter({ className, ...props }) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

export function DrawerTitle({ className, ...props }) {
  const { titleId } = useDrawerContext();
  return (
    <h2
      id={titleId}
      data-slot="drawer-title"
      className={cn("text-base font-semibold text-[var(--text-primary,#0A0A0A)]", className)}
      {...props}
    />
  );
}

export function DrawerDescription({ className, ...props }) {
  const { descriptionId } = useDrawerContext();
  return (
    <p
      id={descriptionId}
      data-slot="drawer-description"
      className={cn("text-sm text-[var(--text-secondary,#525252)]", className)}
      {...props}
    />
  );
}

export default Drawer;
