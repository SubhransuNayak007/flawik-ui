import React, { useState } from "react";
import { Check } from "lucide-react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

export function Checkbox({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  className,
  id,
  ...props
}) {
  const [uncontrolled, setUncontrolled] = useState(defaultChecked);
  const checked = controlledChecked !== undefined ? controlledChecked : uncontrolled;

  const toggle = () => {
    if (disabled) return;
    const next = !checked;
    if (controlledChecked === undefined) setUncontrolled(next);
    onCheckedChange?.(next);
  };

  return (
    <button
      id={id}
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      data-slot="checkbox"
      data-state={checked ? "checked" : "unchecked"}
      onClick={toggle}
      className={cx(
        "peer inline-flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-50",
        checked
          ? "border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-white"
          : "border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)]",
        className
      )}
      {...props}
    >
      {checked && <Check className="size-3.5 stroke-[2.5]" aria-hidden="true" />}
    </button>
  );
}

export default Checkbox;
