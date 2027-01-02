import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const MARKER_VARIANTS = {
  default: "",
  separator:
    "before:mr-2 before:h-px before:min-w-0 before:flex-1 before:bg-[var(--border,#E5E5E5)] after:ml-2 after:h-px after:min-w-0 after:flex-1 after:bg-[var(--border,#E5E5E5)]",
  border: "border-b border-[var(--border,#E5E5E5)] pb-2",
};

export function Marker({
  className,
  variant = "default",
  asChild = false,
  children,
  ...props
}) {
  const classes = cn(
    "group/marker relative flex min-h-4 w-full items-center gap-2 text-left text-sm text-[var(--text-secondary,#525252)] [&_svg:not([class*='size-'])]:size-4",
    MARKER_VARIANTS[variant] || MARKER_VARIANTS.default,
    className
  );

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "marker",
      "data-variant": variant,
      className: cn(classes, children.props.className),
      ...props,
    });
  }

  return (
    <div data-slot="marker" data-variant={variant} className={classes} {...props}>
      {children}
    </div>
  );
}

export function MarkerIcon({ className, ...props }) {
  return (
    <span
      data-slot="marker-icon"
      aria-hidden="true"
      className={cn("size-4 shrink-0 text-[var(--text-subtle,#737373)] [&_svg:not([class*='size-'])]:size-4", className)}
      {...props}
    />
  );
}

export function MarkerContent({ className, ...props }) {
  return (
    <span
      data-slot="marker-content"
      className={cn(
        "min-w-0 break-words group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center",
        className
      )}
      {...props}
    />
  );
}

export default Marker;
