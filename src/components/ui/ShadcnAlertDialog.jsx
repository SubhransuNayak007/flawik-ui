import React, { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const AlertDialogContext = createContext(null);

export function AlertDialog({ open: controlledOpen, defaultOpen = false, onOpenChange, children }) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const titleId = useId();
  const descriptionId = useId();

  const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;
  const setOpen = (next) => {
    if (controlledOpen === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };

  return (
    <AlertDialogContext.Provider value={{ open, setOpen, titleId, descriptionId }}>
      {children}
    </AlertDialogContext.Provider>
  );
}

export function AlertDialogTrigger({ asChild = false, children, onClick, className, ...props }) {
  const ctx = useContext(AlertDialogContext);
  if (!ctx) throw new Error("AlertDialogTrigger must be used within AlertDialog");

  const handleClick = (e) => {
    onClick?.(e);
    if (!e.defaultPrevented) ctx.setOpen(true);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "alert-dialog-trigger",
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
      data-slot="alert-dialog-trigger"
      onClick={handleClick}
      className={cx(
        "inline-flex h-9 items-center justify-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-4 text-sm font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function AlertDialogPortal({ children }) {
  if (typeof document === "undefined") return null;
  return createPortal(children, document.body);
}

export function AlertDialogOverlay({ className, ...props }) {
  return (
    <div
      data-slot="alert-dialog-overlay"
      aria-hidden="true"
      className={cx("fixed inset-0 z-50 bg-black/50", className)}
      {...props}
    />
  );
}

export function AlertDialogContent({ size = "default", className, children, ...props }) {
  const ctx = useContext(AlertDialogContext);
  const contentRef = useRef(null);

  useEffect(() => {
    if (!ctx?.open) return;
    const prevFocus = document.activeElement;
    contentRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        ctx.setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (prevFocus && typeof prevFocus.focus === "function") {
        prevFocus.focus();
      }
    };
  }, [ctx]);

  if (!ctx?.open) return null;

  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <div
        ref={contentRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={ctx.titleId}
        aria-describedby={ctx.descriptionId}
        tabIndex={-1}
        data-slot="alert-dialog-content"
        data-size={size}
        className={cx(
          "fixed top-1/2 left-1/2 z-50 grid w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-6 text-[var(--text-primary,#0A0A0A)] shadow-[var(--shadow-lg)] outline-none",
          size === "sm" ? "max-w-xs" : "max-w-lg",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </AlertDialogPortal>
  );
}

export function AlertDialogHeader({ className, ...props }) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cx("grid gap-1.5 text-center sm:text-left", className)}
      {...props}
    />
  );
}

export function AlertDialogFooter({ className, ...props }) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cx("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export function AlertDialogTitle({ className, ...props }) {
  const ctx = useContext(AlertDialogContext);
  return (
    <h2
      id={ctx?.titleId}
      data-slot="alert-dialog-title"
      className={cx("text-lg font-semibold leading-snug text-[var(--text-primary,#0A0A0A)]", className)}
      {...props}
    />
  );
}

export function AlertDialogDescription({ className, ...props }) {
  const ctx = useContext(AlertDialogContext);
  return (
    <p
      id={ctx?.descriptionId}
      data-slot="alert-dialog-description"
      className={cx("text-sm leading-relaxed text-[var(--text-secondary,#525252)]", className)}
      {...props}
    />
  );
}

export function AlertDialogMedia({ className, ...props }) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cx(
        "mb-2 inline-flex size-12 items-center justify-center rounded-lg bg-[var(--sunken,#F5F5F5)] text-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    />
  );
}

export function AlertDialogAction({ className, onClick, ...props }) {
  const ctx = useContext(AlertDialogContext);
  return (
    <button
      type="button"
      data-slot="alert-dialog-action"
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) ctx?.setOpen(false);
      }}
      className={cx(
        "inline-flex h-9 items-center justify-center rounded-md bg-[var(--component-accent-fill,#0071EB)] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    />
  );
}

export function AlertDialogCancel({ className, onClick, ...props }) {
  const ctx = useContext(AlertDialogContext);
  return (
    <button
      type="button"
      data-slot="alert-dialog-cancel"
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) ctx?.setOpen(false);
      }}
      className={cx(
        "inline-flex h-9 items-center justify-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-4 text-sm font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    />
  );
}

export default AlertDialog;
