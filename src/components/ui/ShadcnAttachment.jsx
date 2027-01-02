import React from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const sizeClasses = {
  default: "gap-2 text-sm",
  sm: "gap-2 text-xs",
  xs: "gap-1.5 rounded-lg text-xs",
};

export function Attachment({
  state = "done",
  size = "default",
  orientation = "horizontal",
  className,
  ...props
}) {
  return (
    <div
      data-slot="attachment"
      data-state={state}
      data-size={size}
      data-orientation={orientation}
      className={cx(
        "group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-xl border bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)] transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--component-accent,#007AFF)]",
        state === "error"
          ? "border-dashed border-[var(--text-primary,#0A0A0A)]"
          : state === "idle"
          ? "border-dashed border-[var(--border-strong,#D4D4D4)]"
          : "border-[var(--border,#E5E5E5)]",
        orientation === "vertical" ? "w-28 flex-col p-2" : "min-w-44 items-center p-2",
        sizeClasses[size] || sizeClasses.default,
        className
      )}
      {...props}
    />
  );
}

export function AttachmentMedia({ variant = "icon", className, ...props }) {
  return (
    <div
      data-slot="attachment-media"
      data-variant={variant}
      className={cx(
        "relative flex aspect-square size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[var(--sunken,#F5F5F5)] text-[var(--text-primary,#0A0A0A)] group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:size-8 group-data-[size=xs]/attachment:size-7",
        variant === "image" && "group-data-[state=uploading]/attachment:opacity-60 group-data-[state=processing]/attachment:opacity-60",
        className
      )}
      {...props}
    />
  );
}

export function AttachmentContent({ className, ...props }) {
  return (
    <div
      data-slot="attachment-content"
      className={cx(
        "max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-1",
        className
      )}
      {...props}
    />
  );
}

export function AttachmentTitle({ className, ...props }) {
  return (
    <span
      data-slot="attachment-title"
      className={cx("block max-w-full min-w-0 truncate font-semibold", className)}
      {...props}
    />
  );
}

export function AttachmentDescription({ className, ...props }) {
  return (
    <span
      data-slot="attachment-description"
      className={cx(
        "mt-0.5 block max-w-full min-w-0 truncate text-xs text-[var(--text-subtle,#737373)]",
        className
      )}
      {...props}
    />
  );
}

export function AttachmentActions({ className, ...props }) {
  return (
    <div
      data-slot="attachment-actions"
      className={cx(
        "relative z-20 flex shrink-0 items-center gap-1 group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:right-3",
        className
      )}
      {...props}
    />
  );
}

export function AttachmentAction({ className, type = "button", ...props }) {
  return (
    <button
      type={type}
      data-slot="attachment-action"
      className={cx(
        "inline-flex size-6 items-center justify-center rounded-md text-[var(--text-secondary,#525252)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] hover:text-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    />
  );
}

export function AttachmentTrigger({ className, type = "button", ...props }) {
  return (
    <button
      type={type}
      data-slot="attachment-trigger"
      className={cx("absolute inset-0 z-10 outline-none", className)}
      {...props}
    />
  );
}

export function AttachmentGroup({ className, ...props }) {
  return (
    <div
      data-slot="attachment-group"
      className={cx("flex min-w-0 flex-wrap gap-3 py-1", className)}
      {...props}
    />
  );
}

export default Attachment;
