import React from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const variantClasses = {
  default:
    "border-transparent bg-[var(--accent,#0A0A0A)] text-[var(--accent-contrast,#FFFFFF)]",
  secondary:
    "border-transparent bg-[var(--sunken,#F5F5F5)] text-[var(--text-primary,#0A0A0A)]",
  accent:
    "border-transparent bg-[var(--component-accent-fill,#0071EB)] text-white",
  destructive:
    "border-dashed border-[var(--text-primary,#0A0A0A)] bg-[var(--sunken,#F5F5F5)] text-[var(--text-primary,#0A0A0A)]",
  outline:
    "border-[var(--border-strong,#D4D4D4)] bg-transparent text-[var(--text-primary,#0A0A0A)]",
  ghost:
    "border-transparent bg-transparent text-[var(--text-secondary,#525252)]",
  link:
    "border-transparent bg-transparent text-[var(--component-accent,#007AFF)] underline-offset-4 hover:underline",
};

export function Badge({
  variant = "default",
  asChild = false,
  className,
  children,
  ...props
}) {
  const classes = cx(
    "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-2 py-0.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] [&>svg]:pointer-events-none [&>svg]:size-3",
    variantClasses[variant] || variantClasses.default,
    className
  );

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "badge",
      "data-variant": variant,
      className: cx(classes, children.props.className),
      ...props,
    });
  }

  return (
    <span
      data-slot="badge"
      data-variant={variant}
      className={classes}
      {...props}
    >
      {children}
    </span>
  );
}

export default Badge;
