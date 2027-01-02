import React from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

export function ButtonGroup({ orientation = "horizontal", className, ...props }) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cx(
        "flex w-fit items-stretch [&>*]:focus-visible:relative [&>*]:focus-visible:z-10",
        orientation === "vertical"
          ? "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none"
          : "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none",
        className
      )}
      {...props}
    />
  );
}

export function ButtonGroupText({ asChild = false, className, children, ...props }) {
  const classes = cx(
    "flex items-center gap-2 rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--sunken,#F5F5F5)] px-3 text-sm font-semibold text-[var(--text-primary,#0A0A0A)] [&_svg]:pointer-events-none [&_svg]:size-4",
    className
  );

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "button-group-text",
      className: cx(classes, children.props.className),
      ...props,
    });
  }

  return (
    <div data-slot="button-group-text" className={classes} {...props}>
      {children}
    </div>
  );
}

export function ButtonGroupSeparator({ orientation = "vertical", className, ...props }) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      data-slot="button-group-separator"
      data-orientation={orientation}
      className={cx(
        "relative m-0 self-stretch bg-[var(--border,#E5E5E5)]",
        orientation === "vertical" ? "w-px" : "h-px w-full",
        className
      )}
      {...props}
    />
  );
}

export default ButtonGroup;
