import React, { createContext, useContext, useMemo } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";

const AlertContext = createContext({ status: "default" });

const STATUS_STYLES = {
  default: "border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]",
  accent:
    "border-[var(--component-accent,#007AFF)]/30 bg-[var(--component-accent,#007AFF)]/8 text-[var(--text-primary)]",
  success: "border-[var(--border-strong)] bg-[var(--elevated)] text-[var(--text-primary)]",
  warning: "border-[var(--border-strong)] bg-[var(--sunken)] text-[var(--text-primary)]",
  danger: "border-[var(--text-primary)]/40 bg-[var(--sunken)] text-[var(--text-primary)]",
};

const STATUS_ICON_COLORS = {
  default: "text-[var(--text-secondary)]",
  accent: "text-[var(--component-accent,#007AFF)]",
  success: "text-[var(--text-primary)]",
  warning: "text-[var(--text-primary)]",
  danger: "text-[var(--text-primary)]",
};

function AlertRoot({ children, className = "", status = "default", role = "status", ...props }) {
  const ctx = useMemo(() => ({ status }), [status]);
  const styleClass = STATUS_STYLES[status] ?? STATUS_STYLES.default;

  return (
    <AlertContext.Provider value={ctx}>
      <div
        role={status === "danger" || status === "warning" ? "alert" : role}
        data-slot="alert-root"
        data-status={status}
        className={`flex w-full items-start gap-3 rounded-2xl border p-4 ${styleClass} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </AlertContext.Provider>
  );
}

function AlertIndicator({ children, className = "", ...props }) {
  const { status } = useContext(AlertContext);
  const iconColor = STATUS_ICON_COLORS[status] ?? STATUS_ICON_COLORS.default;

  const getDefaultIcon = () => {
    const cls = `h-4 w-4 shrink-0 ${iconColor}`;
    switch (status) {
      case "success":
        return <CheckCircle2 className={cls} data-slot="alert-default-icon" aria-hidden="true" />;
      case "warning":
        return <AlertTriangle className={cls} data-slot="alert-default-icon" aria-hidden="true" />;
      case "danger":
        return <AlertCircle className={cls} data-slot="alert-default-icon" aria-hidden="true" />;
      case "accent":
      default:
        return <Info className={cls} data-slot="alert-default-icon" aria-hidden="true" />;
    }
  };

  return (
    <div
      data-slot="alert-indicator"
      className={`mt-0.5 flex shrink-0 items-center justify-center ${className}`.trim()}
      {...props}
    >
      {children ?? getDefaultIcon()}
    </div>
  );
}

function AlertContent({ children, className = "", ...props }) {
  return (
    <div
      data-slot="alert-content"
      className={`min-w-0 flex-1 space-y-1 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function AlertTitle({ children, className = "", ...props }) {
  return (
    <p
      data-slot="alert-title"
      className={`text-sm font-semibold leading-5 text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </p>
  );
}

function AlertDescription({ children, className = "", ...props }) {
  return (
    <p
      data-slot="alert-description"
      className={`text-sm leading-5 text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </p>
  );
}

export const HeroUiAlert = Object.assign(AlertRoot, {
  Indicator: AlertIndicator,
  Content: AlertContent,
  Title: AlertTitle,
  Description: AlertDescription,
});

export default HeroUiAlert;
