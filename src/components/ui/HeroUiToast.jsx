import React, { useEffect } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";

const VARIANT_CLASSES = {
  default: "border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]",
  accent:
    "border-[var(--component-accent,#007AFF)]/30 bg-[var(--surface)] text-[var(--text-primary)]",
  success: "border-[var(--border-strong)] bg-[var(--elevated)] text-[var(--text-primary)]",
  warning: "border-[var(--border-strong)] bg-[var(--sunken)] text-[var(--text-primary)]",
  danger: "border-[var(--text-primary)]/40 bg-[var(--sunken)] text-[var(--text-primary)]",
};

function ToastIcon({ variant }) {
  const cls =
    variant === "accent"
      ? "h-4 w-4 shrink-0 text-[var(--component-accent,#007AFF)]"
      : "h-4 w-4 shrink-0 text-[var(--text-primary)]";
  switch (variant) {
    case "success":
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case "warning":
      return <AlertTriangle className={cls} aria-hidden="true" />;
    case "danger":
      return <AlertCircle className={cls} aria-hidden="true" />;
    default:
      return <Info className={cls} aria-hidden="true" />;
  }
}

/**
 * HeroUI-inspired Toast notification component.
 */
export function HeroUiToast({
  title,
  description,
  variant = "default",
  onClose,
  duration = 4000,
  action,
  className = "",
  ...props
}) {
  useEffect(() => {
    if (!duration || !onClose) return;
    const id = setTimeout(onClose, duration);
    return () => clearTimeout(id);
  }, [duration, onClose]);

  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default;

  return (
    <div
      role={variant === "danger" || variant === "warning" ? "alert" : "status"}
      aria-live="polite"
      data-slot="toast"
      data-variant={variant}
      className={`flex w-full max-w-sm items-start gap-3 rounded-2xl border p-3.5 shadow-lg ${variantClass} ${className}`.trim()}
      {...props}
    >
      <div className="mt-0.5 flex shrink-0 items-center justify-center">
        <ToastIcon variant={variant} />
      </div>
      <div className="min-w-0 flex-1 space-y-0.5">
        {title && (
          <p data-slot="toast-title" className="text-sm font-semibold text-[var(--text-primary)]">
            {title}
          </p>
        )}
        {description && (
          <p data-slot="toast-description" className="text-xs leading-5 text-[var(--text-secondary)]">
            {description}
          </p>
        )}
        {action && <div className="pt-1.5">{action}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={onClose}
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--text-subtle)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

function ToastRegion({ children, placement = "bottom-end", className = "", ...props }) {
  const posClass =
    placement === "top-end"
      ? "top-4 right-4"
      : placement === "top-start"
        ? "top-4 left-4"
        : placement === "bottom-start"
          ? "bottom-4 left-4"
          : "bottom-4 right-4";

  return (
    <div
      role="region"
      aria-label="Notifications"
      data-slot="toast-region"
      className={`fixed z-50 flex flex-col gap-2 ${posClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

HeroUiToast.Region = ToastRegion;
HeroUiToast.displayName = "HeroUiToast";

export default HeroUiToast;
