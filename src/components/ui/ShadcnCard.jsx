import React from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

export function Card({ className, ...props }) {
  return (
    <div
      data-slot="card"
      className={cx(
        "flex flex-col gap-5 rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] py-5 text-[var(--text-primary,#0A0A0A)] shadow-[var(--shadow-sm)]",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return (
    <div
      data-slot="card-header"
      className={cx(
        "grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-5 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-5",
        className
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }) {
  return (
    <div
      data-slot="card-title"
      className={cx("leading-none font-semibold text-[var(--text-primary,#0A0A0A)]", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }) {
  return (
    <div
      data-slot="card-description"
      className={cx("text-sm text-[var(--text-secondary,#525252)]", className)}
      {...props}
    />
  );
}

export function CardAction({ className, ...props }) {
  return (
    <div
      data-slot="card-action"
      className={cx("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }) {
  return <div data-slot="card-content" className={cx("px-5", className)} {...props} />;
}

export function CardFooter({ className, ...props }) {
  return (
    <div
      data-slot="card-footer"
      className={cx("flex items-center px-5 [.border-t]:pt-5", className)}
      {...props}
    />
  );
}

export default Card;
