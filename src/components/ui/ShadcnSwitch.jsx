import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function Switch({
  className,
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  size = "default",
  onClick,
  ...props
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultChecked);
  const isControlled = checkedProp !== undefined;
  const checked = isControlled ? checkedProp : uncontrolled;

  const toggle = () => {
    if (disabled) return;
    const next = !checked;
    if (!isControlled) setUncontrolled(next);
    onCheckedChange?.(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      data-slot="switch"
      data-size={size}
      data-state={checked ? "checked" : "unchecked"}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) toggle();
      }}
      className={cn(
        "peer inline-flex shrink-0 items-center rounded-full border border-transparent p-0.5 shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" ? "h-4 w-7" : "h-5 w-9",
        checked
          ? "bg-[var(--component-accent-fill,#0071EB)]"
          : "bg-[var(--border-strong,#D4D4D4)]",
        className
      )}
      {...props}
    >
      <span
        data-slot="switch-thumb"
        aria-hidden="true"
        className={cn(
          "pointer-events-none block rounded-full bg-white shadow-xs transition-transform duration-150",
          size === "sm" ? "size-3" : "size-4",
          checked ? (size === "sm" ? "translate-x-3" : "translate-x-4") : "translate-x-0"
        )}
      />
    </button>
  );
}

export default Switch;
