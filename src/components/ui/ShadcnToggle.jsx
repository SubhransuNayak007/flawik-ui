import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const sizeClasses = {
  default: "h-9 min-w-9 px-2.5",
  sm: "h-8 min-w-8 px-2 text-xs",
  lg: "h-10 min-w-10 px-3",
};

export function Toggle({
  className,
  variant = "default",
  size = "default",
  pressed: pressedProp,
  defaultPressed = false,
  onPressedChange,
  disabled = false,
  onClick,
  ...props
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultPressed);
  const isControlled = pressedProp !== undefined;
  const pressed = isControlled ? pressedProp : uncontrolled;

  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={disabled}
      data-slot="toggle"
      data-state={pressed ? "on" : "off"}
      data-variant={variant}
      data-size={size}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && !disabled) {
          const next = !pressed;
          if (!isControlled) setUncontrolled(next);
          onPressedChange?.(next);
        }
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        sizeClasses[size] || sizeClasses.default,
        variant === "outline" && "border border-[var(--border-strong,#D4D4D4)] shadow-xs",
        pressed
          ? "bg-[var(--sunken,#F5F5F5)] text-[var(--component-accent,#007AFF)]"
          : "bg-transparent text-[var(--text-secondary,#525252)] hover:bg-[var(--elevated,#FAFAFA)] hover:text-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    />
  );
}

export default Toggle;
