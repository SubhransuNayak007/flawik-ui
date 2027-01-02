import React from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const variantClasses = {
  default:
    "*:data-[slot=bubble-content]:bg-[var(--component-accent-fill,#0071EB)] *:data-[slot=bubble-content]:text-white",
  secondary:
    "*:data-[slot=bubble-content]:bg-[var(--sunken,#F5F5F5)] *:data-[slot=bubble-content]:text-[var(--text-primary,#0A0A0A)]",
  muted:
    "*:data-[slot=bubble-content]:bg-[var(--sunken,#F5F5F5)] *:data-[slot=bubble-content]:text-[var(--text-secondary,#525252)]",
  outline:
    "*:data-[slot=bubble-content]:border-[var(--border,#E5E5E5)] *:data-[slot=bubble-content]:bg-[var(--surface,#FFFFFF)] *:data-[slot=bubble-content]:text-[var(--text-primary,#0A0A0A)]",
  ghost:
    "max-w-full *:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0 *:data-[slot=bubble-content]:text-[var(--text-primary,#0A0A0A)]",
  destructive:
    "*:data-[slot=bubble-content]:border-dashed *:data-[slot=bubble-content]:border-[var(--text-primary,#0A0A0A)] *:data-[slot=bubble-content]:bg-[var(--sunken,#F5F5F5)] *:data-[slot=bubble-content]:text-[var(--text-primary,#0A0A0A)]",
};

export function BubbleGroup({ className, ...props }) {
  return (
    <div
      data-slot="bubble-group"
      className={cx("flex min-w-0 flex-col gap-2.5", className)}
      {...props}
    />
  );
}

export function Bubble({ variant = "default", align = "start", className, ...props }) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cx(
        "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1",
        align === "end" && "self-end",
        variantClasses[variant] || variantClasses.default,
        className
      )}
      {...props}
    />
  );
}

export function BubbleContent({ asChild = false, className, children, ...props }) {
  const classes = cx(
    "w-fit max-w-full min-w-0 overflow-hidden rounded-xl border border-transparent px-3.5 py-2 text-sm leading-relaxed break-words group-data-[align=end]/bubble:self-end",
    className
  );

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "bubble-content",
      className: cx(classes, children.props.className),
      ...props,
    });
  }

  return (
    <div data-slot="bubble-content" className={classes} {...props}>
      {children}
    </div>
  );
}

export function BubbleReactions({ side = "bottom", align = "end", className, ...props }) {
  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cx(
        "absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] px-1.5 py-0.5 text-xs font-semibold text-[var(--text-primary,#0A0A0A)]",
        side === "top" ? "top-0 -translate-y-3/4" : "bottom-0 translate-y-3/4",
        align === "start" ? "left-3" : "right-3",
        className
      )}
      {...props}
    />
  );
}

export default Bubble;
