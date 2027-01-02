import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";

const AlertDialogContext = createContext({
  isOpen: false,
  setIsOpen: () => {},
  close: () => {},
});

function AlertDialogRoot({
  children,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setIsOpen = (next) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const close = () => setIsOpen(false);

  const ctx = useMemo(() => ({ isOpen, setIsOpen, close }), [isOpen]);

  return (
    <AlertDialogContext.Provider value={ctx}>
      <div data-slot="alert-dialog-root">{children}</div>
    </AlertDialogContext.Provider>
  );
}

function AlertDialogTrigger({ children, className = "", onClick, ...props }) {
  const { setIsOpen } = useContext(AlertDialogContext);

  const handleClick = (e) => {
    onClick?.(e);
    setIsOpen(true);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      data-slot="alert-dialog-trigger"
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick(e);
        }
      }}
      className={`inline-flex cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] rounded-xl ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function AlertDialogBackdrop({
  children,
  className = "",
  variant = "opaque",
  isDismissable = false,
  isKeyboardDismissDisabled = true,
  ...props
}) {
  const { isOpen, close } = useContext(AlertDialogContext);

  useEffect(() => {
    if (!isOpen || isKeyboardDismissDisabled) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, isKeyboardDismissDisabled, close]);

  if (!isOpen) return null;

  const bgClass =
    variant === "blur"
      ? "bg-black/45 backdrop-blur-sm"
      : variant === "transparent"
        ? "bg-transparent"
        : "bg-black/50";

  return (
    <div
      data-slot="alert-dialog-backdrop"
      data-variant={variant}
      onClick={() => {
        if (isDismissable) close();
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${bgClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function AlertDialogContainer({
  children,
  className = "",
  placement = "center",
  size = "md",
  ...props
}) {
  const sizeClass =
    size === "xs"
      ? "max-w-xs"
      : size === "sm"
        ? "max-w-sm"
        : size === "lg"
          ? "max-w-lg"
          : "max-w-md";

  const alignClass =
    placement === "top"
      ? "self-start mt-16"
      : placement === "bottom"
        ? "self-end mb-16"
        : "self-center";

  return (
    <div
      data-slot="alert-dialog-container"
      data-placement={placement}
      onClick={(e) => e.stopPropagation()}
      className={`w-full ${sizeClass} ${alignClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function AlertDialogDialog({ children, className = "", ...props }) {
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      data-slot="alert-dialog-dialog"
      className={`relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-xl)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function AlertDialogHeader({ children, className = "", ...props }) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={`mb-3 flex flex-col gap-2 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function AlertDialogIcon({ children, className = "", status = "default", ...props }) {
  const icon = (() => {
    const cls = "h-5 w-5";
    switch (status) {
      case "success":
        return <CheckCircle2 className={cls} aria-hidden="true" />;
      case "warning":
        return <AlertTriangle className={cls} aria-hidden="true" />;
      case "danger":
        return <AlertCircle className={cls} aria-hidden="true" />;
      case "accent":
      default:
        return <Info className={cls} aria-hidden="true" />;
    }
  })();

  return (
    <div
      data-slot="alert-dialog-icon"
      data-status={status}
      className={`flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] ${
        status === "accent"
          ? "text-[var(--component-accent,#007AFF)]"
          : "text-[var(--text-primary)]"
      } ${className}`.trim()}
      {...props}
    >
      {children ?? icon}
    </div>
  );
}

function AlertDialogHeading({ children, className = "", ...props }) {
  return (
    <h2
      data-slot="alert-dialog-heading"
      className={`text-base font-semibold leading-6 text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </h2>
  );
}

function AlertDialogBody({ children, className = "", ...props }) {
  return (
    <div
      data-slot="alert-dialog-body"
      className={`text-sm leading-relaxed text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function AlertDialogFooter({ children, className = "", ...props }) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={`mt-6 flex items-center justify-end gap-2 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function AlertDialogCloseTrigger({ className = "", onClick, ...props }) {
  const { close } = useContext(AlertDialogContext);

  return (
    <button
      type="button"
      aria-label="Close alert dialog"
      data-slot="alert-dialog-close-trigger"
      onClick={(e) => {
        onClick?.(e);
        close();
      }}
      className={`absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-subtle)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      <X className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

export const HeroUiAlertDialog = Object.assign(AlertDialogRoot, {
  Trigger: AlertDialogTrigger,
  Backdrop: AlertDialogBackdrop,
  Container: AlertDialogContainer,
  Dialog: AlertDialogDialog,
  Header: AlertDialogHeader,
  Icon: AlertDialogIcon,
  Heading: AlertDialogHeading,
  Body: AlertDialogBody,
  Footer: AlertDialogFooter,
  CloseTrigger: AlertDialogCloseTrigger,
});

export default HeroUiAlertDialog;
