import React, { createContext, useContext, useId, useState } from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const CollapsibleContext = createContext(null);

export function Collapsible({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  className,
  children,
  ...props
}) {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);
  const contentId = useId();
  const open = controlledOpen !== undefined ? controlledOpen : uncontrolled;

  const setOpen = (next) => {
    if (disabled) return;
    if (controlledOpen === undefined) setUncontrolled(next);
    onOpenChange?.(next);
  };

  return (
    <CollapsibleContext.Provider value={{ open, setOpen, disabled, contentId }}>
      <div
        data-slot="collapsible"
        data-state={open ? "open" : "closed"}
        className={cx("w-full", className)}
        {...props}
      >
        {children}
      </div>
    </CollapsibleContext.Provider>
  );
}

export function CollapsibleTrigger({ asChild = false, children, onClick, className, ...props }) {
  const ctx = useContext(CollapsibleContext);
  if (!ctx) throw new Error("CollapsibleTrigger must be used within Collapsible");

  const handleClick = (e) => {
    onClick?.(e);
    if (!e.defaultPrevented) ctx.setOpen(!ctx.open);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "collapsible-trigger",
      "data-state": ctx.open ? "open" : "closed",
      "aria-expanded": ctx.open,
      "aria-controls": ctx.contentId,
      disabled: ctx.disabled || children.props.disabled,
      onClick: (e) => {
        children.props.onClick?.(e);
        handleClick(e);
      },
      ...props,
    });
  }

  return (
    <button
      type="button"
      data-slot="collapsible-trigger"
      data-state={ctx.open ? "open" : "closed"}
      aria-expanded={ctx.open}
      aria-controls={ctx.contentId}
      disabled={ctx.disabled}
      onClick={handleClick}
      className={cx(
        "rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function CollapsibleContent({ className, children, ...props }) {
  const ctx = useContext(CollapsibleContext);
  if (!ctx) throw new Error("CollapsibleContent must be used within Collapsible");

  if (!ctx.open) return null;

  return (
    <div
      id={ctx.contentId}
      data-slot="collapsible-content"
      data-state={ctx.open ? "open" : "closed"}
      className={cx(className)}
      {...props}
    >
      {children}
    </div>
  );
}

export default Collapsible;
