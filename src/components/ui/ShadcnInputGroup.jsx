import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function InputGroup({ className, ...props }) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group relative flex h-9 w-full min-w-0 items-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--bg,#FFFFFF)] shadow-xs outline-none",
        "has-[>textarea]:h-auto",
        "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col",
        "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col",
        "has-[[data-slot=input-group-control]:focus-visible]:outline-2 has-[[data-slot=input-group-control]:focus-visible]:outline-offset-2 has-[[data-slot=input-group-control]:focus-visible]:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    />
  );
}

const ALIGN_CLASSES = {
  "inline-start": "order-first pl-3",
  "inline-end": "order-last pr-3",
  "block-start": "order-first w-full justify-start px-3 pt-2.5",
  "block-end": "order-last w-full justify-start px-3 pb-2.5",
};

export function InputGroupAddon({ className, align = "inline-start", onClick, ...props }) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      onClick={(e) => {
        onClick?.(e);
        if (e.target.closest("button")) return;
        e.currentTarget.parentElement?.querySelector("input,textarea")?.focus();
      }}
      className={cn(
        "flex h-auto cursor-text items-center justify-center gap-2 text-sm font-medium text-[var(--text-subtle,#737373)] select-none [&_svg:not([class*='size-'])]:size-4",
        ALIGN_CLASSES[align] || ALIGN_CLASSES["inline-start"],
        className
      )}
      {...props}
    />
  );
}

const BUTTON_SIZE_CLASSES = {
  xs: "h-6 gap-1 rounded-sm px-2 text-xs",
  sm: "h-7 gap-1.5 rounded-md px-2.5 text-sm",
  "icon-xs": "size-6 rounded-sm p-0",
  "icon-sm": "size-7 rounded-md p-0",
};

export function InputGroupButton({
  className,
  type = "button",
  size = "xs",
  ...props
}) {
  return (
    <button
      type={type}
      data-slot="input-group-button"
      data-size={size}
      className={cn(
        "inline-flex items-center justify-center font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        BUTTON_SIZE_CLASSES[size] || BUTTON_SIZE_CLASSES.xs,
        className
      )}
      {...props}
    />
  );
}

export function InputGroupText({ className, ...props }) {
  return (
    <span
      data-slot="input-group-text"
      className={cn(
        "flex items-center gap-1.5 text-sm text-[var(--text-subtle,#737373)] [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  );
}

export function InputGroupInput({ className, ...props }) {
  return (
    <input
      data-slot="input-group-control"
      className={cn(
        "h-full min-w-0 flex-1 bg-transparent px-2.5 text-sm text-[var(--text-primary,#0A0A0A)] placeholder:text-[var(--text-subtle,#737373)] outline-none",
        className
      )}
      {...props}
    />
  );
}

export function InputGroupTextarea({ className, ...props }) {
  return (
    <textarea
      data-slot="input-group-control"
      className={cn(
        "w-full min-w-0 flex-1 resize-none bg-transparent px-3 py-2.5 text-sm text-[var(--text-primary,#0A0A0A)] placeholder:text-[var(--text-subtle,#737373)] outline-none",
        className
      )}
      {...props}
    />
  );
}

export default InputGroup;
