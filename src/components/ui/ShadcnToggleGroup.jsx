import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const ToggleGroupContext = React.createContext({
  type: "single",
  variant: "default",
  size: "default",
  spacing: 0,
  isSelected: () => false,
  toggle: () => {},
});

const toggleSizeClasses = {
  default: "h-9 min-w-9 px-3",
  sm: "h-8 min-w-8 px-2.5 text-xs",
  lg: "h-10 min-w-10 px-3.5",
};

export function ToggleGroup({
  className,
  type = "single",
  variant = "default",
  size = "default",
  spacing = 0,
  value: valueProp,
  defaultValue,
  onValueChange,
  disabled = false,
  children,
  ...props
}) {
  const isMultiple = type === "multiple";
  const [uncontrolled, setUncontrolled] = React.useState(() => {
    if (defaultValue !== undefined) return defaultValue;
    return isMultiple ? [] : "";
  });
  const value = valueProp !== undefined ? valueProp : uncontrolled;

  const isSelected = React.useCallback(
    (itemValue) =>
      isMultiple ? Array.isArray(value) && value.includes(itemValue) : value === itemValue,
    [isMultiple, value]
  );

  const toggle = React.useCallback(
    (itemValue) => {
      if (disabled) return;
      let next;
      if (isMultiple) {
        const list = Array.isArray(value) ? value : [];
        next = list.includes(itemValue)
          ? list.filter((v) => v !== itemValue)
          : [...list, itemValue];
      } else {
        next = value === itemValue ? "" : itemValue;
      }
      if (valueProp === undefined) setUncontrolled(next);
      onValueChange?.(next);
    },
    [disabled, isMultiple, onValueChange, value, valueProp]
  );

  return (
    <ToggleGroupContext.Provider value={{ type, variant, size, spacing, isSelected, toggle, disabled }}>
      <div
        role="group"
        data-slot="toggle-group"
        data-variant={variant}
        data-size={size}
        data-spacing={spacing}
        style={spacing ? { gap: `${spacing * 0.25}rem` } : undefined}
        className={cn("inline-flex w-fit items-center rounded-md", className)}
        {...props}
      >
        {children}
      </div>
    </ToggleGroupContext.Provider>
  );
}

export function ToggleGroupItem({
  className,
  value,
  variant,
  size,
  disabled: itemDisabled = false,
  onClick,
  children,
  ...props
}) {
  const ctx = React.useContext(ToggleGroupContext);
  const resolvedVariant = variant || ctx.variant || "default";
  const resolvedSize = size || ctx.size || "default";
  const pressed = ctx.isSelected(value);
  const disabled = ctx.disabled || itemDisabled;
  const joined = !ctx.spacing;

  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={disabled}
      data-slot="toggle-group-item"
      data-state={pressed ? "on" : "off"}
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && !disabled) ctx.toggle(value);
      }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-1.5 text-sm font-semibold whitespace-nowrap transition-colors focus:z-10 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
        toggleSizeClasses[resolvedSize] || toggleSizeClasses.default,
        joined
          ? "rounded-none first:rounded-l-md last:rounded-r-md"
          : "rounded-md",
        resolvedVariant === "outline" &&
          cn(
            "border border-[var(--border-strong,#D4D4D4)]",
            joined && "border-l-0 first:border-l"
          ),
        pressed
          ? "bg-[var(--sunken,#F5F5F5)] text-[var(--component-accent,#007AFF)]"
          : "bg-transparent text-[var(--text-secondary,#525252)] hover:bg-[var(--elevated,#FAFAFA)] hover:text-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default ToggleGroup;
