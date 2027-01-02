import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function ItemGroup({ className, ...props }) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn("group/item-group flex flex-col", className)}
      {...props}
    />
  );
}

export function ItemSeparator({ className, ...props }) {
  return (
    <div
      role="separator"
      data-slot="item-separator"
      className={cn("my-0 h-px w-full bg-[var(--border,#E5E5E5)]", className)}
      {...props}
    />
  );
}

const ITEM_VARIANTS = {
  default: "border-transparent bg-transparent",
  outline: "border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)]",
  muted: "border-transparent bg-[var(--sunken,#F5F5F5)]",
};

const ITEM_SIZES = {
  default: "gap-4 p-4",
  sm: "gap-2.5 px-3.5 py-2.5",
};

export function Item({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  children,
  ...props
}) {
  const classes = cn(
    "group/item flex flex-wrap items-center rounded-md border text-sm text-[var(--text-primary,#0A0A0A)] transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
    ITEM_VARIANTS[variant] || ITEM_VARIANTS.default,
    ITEM_SIZES[size] || ITEM_SIZES.default,
    className
  );

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "item",
      "data-variant": variant,
      "data-size": size,
      className: cn(classes, children.props.className),
      ...props,
    });
  }

  return (
    <div
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={classes}
      {...props}
    >
      {children}
    </div>
  );
}

export function ItemMedia({ className, variant = "default", ...props }) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(
        "flex shrink-0 items-center justify-center gap-2 [&_svg]:pointer-events-none",
        variant === "icon" &&
          "size-8 rounded-sm border border-[var(--border,#E5E5E5)] bg-[var(--sunken,#F5F5F5)] text-[var(--text-primary,#0A0A0A)] [&_svg:not([class*='size-'])]:size-4",
        variant === "image" &&
          "size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover",
        className
      )}
      {...props}
    />
  );
}

export function ItemContent({ className, ...props }) {
  return (
    <div
      data-slot="item-content"
      className={cn("flex flex-1 flex-col gap-0.5 min-w-0", className)}
      {...props}
    />
  );
}

export function ItemTitle({ className, ...props }) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "flex w-fit items-center gap-2 text-sm leading-snug font-semibold text-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    />
  );
}

export function ItemDescription({ className, ...props }) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "line-clamp-2 text-sm leading-normal font-normal text-[var(--text-secondary,#525252)]",
        className
      )}
      {...props}
    />
  );
}

export function ItemActions({ className, ...props }) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  );
}

export function ItemHeader({ className, ...props }) {
  return (
    <div
      data-slot="item-header"
      className={cn("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}

export function ItemFooter({ className, ...props }) {
  return (
    <div
      data-slot="item-footer"
      className={cn("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}

export default Item;
