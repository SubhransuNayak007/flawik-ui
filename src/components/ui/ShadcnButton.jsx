import React from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const variantClasses = {
  default:
    "bg-[var(--component-accent-fill,#0071EB)] text-white hover:opacity-90",
  primary:
    "bg-[var(--accent,#0A0A0A)] text-[var(--accent-contrast,#FFFFFF)] hover:opacity-90",
  destructive:
    "border border-dashed border-[var(--text-primary,#0A0A0A)] bg-[var(--sunken,#F5F5F5)] text-[var(--text-primary,#0A0A0A)] hover:bg-[var(--border,#E5E5E5)]",
  outline:
    "border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)] hover:bg-[var(--sunken,#F5F5F5)]",
  secondary:
    "bg-[var(--sunken,#F5F5F5)] text-[var(--text-primary,#0A0A0A)] hover:bg-[var(--border,#E5E5E5)]",
  ghost:
    "text-[var(--text-primary,#0A0A0A)] hover:bg-[var(--sunken,#F5F5F5)]",
  link:
    "text-[var(--component-accent,#007AFF)] underline-offset-4 hover:underline",
};

const sizeClasses = {
  default: "h-9 px-4 py-2",
  xs: "h-6 gap-1 rounded-md px-2 text-xs",
  sm: "h-8 gap-1.5 rounded-md px-3",
  lg: "h-10 rounded-md px-6",
  icon: "size-9",
  "icon-xs": "size-6 rounded-md",
  "icon-sm": "size-8",
  "icon-lg": "size-10",
};

function buttonVariants({ variant = "default", size = "default", className } = {}) {
  return cx(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    variantClasses[variant] || variantClasses.default,
    sizeClasses[size] || sizeClasses.default,
    className
  );
}

export function Button({
  variant = "default",
  size = "default",
  asChild = false,
  className,
  type = "button",
  children,
  ...props
}) {
  const classes = buttonVariants({ variant, size, className });

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "button",
      "data-variant": variant,
      "data-size": size,
      className: cx(classes, children.props.className),
      ...props,
    });
  }

  return (
    <button
      type={type}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
