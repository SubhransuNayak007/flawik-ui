import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function Empty({ className, ...props }) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border border-dashed border-[var(--border-strong,#D4D4D4)] p-6 text-center md:p-10",
        className
      )}
      {...props}
    />
  );
}

export function EmptyHeader({ className, ...props }) {
  return (
    <div
      data-slot="empty-header"
      className={cn("flex max-w-sm flex-col items-center gap-2 text-center", className)}
      {...props}
    />
  );
}

export function EmptyMedia({ className, variant = "default", ...props }) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(
        "mb-1 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
        variant === "icon"
          ? "size-10 rounded-lg bg-[var(--sunken,#F5F5F5)] text-[var(--text-primary,#0A0A0A)] [&_svg:not([class*='size-'])]:size-5"
          : "bg-transparent",
        className
      )}
      {...props}
    />
  );
}

export function EmptyTitle({ className, ...props }) {
  return (
    <div
      data-slot="empty-title"
      className={cn("text-lg font-semibold tracking-tight text-[var(--text-primary,#0A0A0A)]", className)}
      {...props}
    />
  );
}

export function EmptyDescription({ className, ...props }) {
  return (
    <p
      data-slot="empty-description"
      className={cn(
        "text-sm leading-relaxed text-[var(--text-secondary,#525252)] [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    />
  );
}

export function EmptyContent({ className, ...props }) {
  return (
    <div
      data-slot="empty-content"
      className={cn("flex w-full max-w-sm min-w-0 flex-col items-center gap-3 text-sm", className)}
      {...props}
    />
  );
}

export default Empty;
