import * as React from "react";
import { createPortal } from "react-dom";
import { XIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const DialogContext = React.createContext(null);

function useDialogContext() {
  const ctx = React.useContext(DialogContext);
  if (!ctx) {
    throw new Error("Dialog components must be used within <Dialog>.");
  }
  return ctx;
}

export function Dialog({ open: openProp, defaultOpen = false, onOpenChange, children }) {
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
    <DialogContext.Provider value={{ open, setOpen, titleId, descriptionId, triggerRef }}>
      <div data-slot="dialog" className="contents">
        {children}
      </div>
    </DialogContext.Provider>
  );
}

export function DialogTrigger({ asChild = false, onClick, children, ...props }) {
  const { open, setOpen, triggerRef } = useDialogContext();

  const handleClick = (e) => {
    onClick?.(e);
    if (!e.defaultPrevented) setOpen(true);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "dialog-trigger",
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
      data-slot="dialog-trigger"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={handleClick}
      className={cn(
        "inline-flex h-9 items-center justify-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-4 text-sm font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        props.className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function DialogPortal({ children }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted || typeof document === "undefined") return null;
  return createPortal(children, document.body);
}

export function DialogClose({ asChild = false, onClick, children, className, ...props }) {
  const { setOpen } = useDialogContext();

  const handleClick = (e) => {
    onClick?.(e);
    if (!e.defaultPrevented) setOpen(false);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "dialog-close",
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
      data-slot="dialog-close"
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

export function DialogOverlay({ className, ...props }) {
  const { setOpen } = useDialogContext();
  return (
    <div
      data-slot="dialog-overlay"
      aria-hidden="true"
      onClick={() => setOpen(false)}
      className={cn("fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px]", className)}
      {...props}
    />
  );
}

export function DialogContent({
  className,
  children,
  showCloseButton = true,
  onEscapeKeyDown,
  ...props
}) {
  const { open, setOpen, titleId, descriptionId, triggerRef } = useDialogContext();
  const contentRef = React.useRef(null);

  React.useEffect(() => {
    if (!open) return;
    const prevActive = document.activeElement;
    const contentEl = contentRef.current;
    const focusable = contentEl?.querySelector(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    (focusable || contentEl)?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onEscapeKeyDown?.(e);
        if (!e.defaultPrevented) {
          setOpen(false);
        }
      }
      if (e.key === "Tab" && contentEl) {
        const items = Array.from(
          contentEl.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (triggerRef.current && typeof triggerRef.current.focus === "function") {
        triggerRef.current.focus();
      } else if (prevActive && typeof prevActive.focus === "function") {
        prevActive.focus();
      }
    };
  }, [open, onEscapeKeyDown, setOpen, triggerRef]);

  if (!open) return null;

  return (
    <DialogPortal>
      <DialogOverlay />
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        data-slot="dialog-content"
        data-state="open"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-6 text-[var(--text-primary,#0A0A0A)] shadow-lg outline-none sm:max-w-lg",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <button
            type="button"
            data-slot="dialog-close"
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 inline-flex size-7 items-center justify-center rounded-sm text-[var(--text-secondary,#525252)] opacity-80 transition-opacity hover:opacity-100 hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            <XIcon className="size-4" />
            <span className="sr-only">Close</span>
          </button>
        )}
      </div>
    </DialogPortal>
  );
}

export function DialogHeader({ className, ...props }) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  );
}

export function DialogFooter({ className, showCloseButton = false, children, ...props }) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    >
      {children}
      {showCloseButton && <DialogClose>Close</DialogClose>}
    </div>
  );
}

export function DialogTitle({ className, ...props }) {
  const { titleId } = useDialogContext();
  return (
    <h2
      id={titleId}
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-semibold text-[var(--text-primary,#0A0A0A)]", className)}
      {...props}
    />
  );
}

export function DialogDescription({ className, ...props }) {
  const { descriptionId } = useDialogContext();
  return (
    <p
      id={descriptionId}
      data-slot="dialog-description"
      className={cn("text-sm text-[var(--text-secondary,#525252)]", className)}
      {...props}
    />
  );
}

export default Dialog;
