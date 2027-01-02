import React from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const variantStyles = {
  default:
    "border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)]",
  destructive:
    "border-dashed border-[var(--text-primary,#0A0A0A)] bg-[var(--sunken,#F5F5F5)] text-[var(--text-primary,#0A0A0A)]",
};

export function Alert({ variant = "default", className, ...props }) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role="alert"
      className={cx(
        "relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-lg border px-4 py-3 text-sm has-[>svg]:grid-cols-[1rem_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
        variantStyles[variant] || variantStyles.default,
        className
      )}
      {...props}
    />
  );
}

export function AlertTitle({ className, ...props }) {
  return (
    <div
      data-slot="alert-title"
      className={cx("col-start-2 line-clamp-1 min-h-4 font-semibold tracking-tight", className)}
      {...props}
    />
  );
}

export function AlertDescription({ className, ...props }) {
  return (
    <div
      data-slot="alert-description"
      className={cx(
        "col-start-2 grid justify-items-start gap-1 text-sm text-[var(--text-secondary,#525252)] [&_p]:leading-relaxed",
        className
      )}
      {...props}
    />
  );
}

export default Alert;
