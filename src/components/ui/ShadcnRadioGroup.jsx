import * as React from "react";
import { CircleIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const RadioGroupContext = React.createContext(null);

export function RadioGroup({
  className,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  disabled = false,
  name,
  orientation = "vertical",
  children,
  ...props
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const isControlled = valueProp !== undefined;
  const value = isControlled ? valueProp : uncontrolled;
  const groupRef = React.useRef(null);

  const select = React.useCallback(
    (next) => {
      if (disabled) return;
      if (!isControlled) setUncontrolled(next);
      onValueChange?.(next);
    },
    [disabled, isControlled, onValueChange]
  );

  const handleKeyDown = (e) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
    if (!keys.includes(e.key)) return;
    const root = groupRef.current;
    if (!root) return;
    const items = Array.from(
      root.querySelectorAll('[role="radio"]:not([disabled])')
    );
    if (items.length === 0) return;
    const index = items.indexOf(document.activeElement);
    if (index === -1) return;
    e.preventDefault();
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = items[(index + delta + items.length) % items.length];
    next.focus();
    const nextVal = next.getAttribute("data-value");
    if (nextVal !== null) select(nextVal);
  };

  return (
    <RadioGroupContext.Provider value={{ value, select, disabled, name }}>
      <div
        ref={groupRef}
        role="radiogroup"
        aria-orientation={orientation}
        data-slot="radio-group"
        onKeyDown={handleKeyDown}
        className={cn(
          orientation === "horizontal" ? "flex flex-wrap gap-4" : "grid gap-3",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

export function RadioGroupItem({
  className,
  value,
  disabled: itemDisabled = false,
  id,
  onClick,
  ...props
}) {
  const ctx = React.useContext(RadioGroupContext);
  if (!ctx) throw new Error("RadioGroupItem must be used within <RadioGroup>.");

  const checked = ctx.value === value;
  const disabled = ctx.disabled || itemDisabled;

  return (
    <button
      id={id}
      type="button"
      role="radio"
      aria-checked={checked}
      disabled={disabled}
      data-slot="radio-group-item"
      data-value={value}
      data-state={checked ? "checked" : "unchecked"}
      data-disabled={disabled ? "" : undefined}
      tabIndex={checked ? 0 : -1}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && !disabled) ctx.select(value);
      }}
      className={cn(
        "relative inline-flex aspect-square size-4 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] text-[var(--component-accent,#007AFF)] shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-50",
        checked && "border-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    >
      {checked && (
        <span
          data-slot="radio-group-indicator"
          className="flex items-center justify-center"
        >
          <CircleIcon className="size-2 fill-[var(--component-accent,#007AFF)] text-[var(--component-accent,#007AFF)]" />
        </span>
      )}
    </button>
  );
}

export default RadioGroup;
