import React, { createContext, useContext, useId, useMemo, useState } from "react";
import { Check, Minus } from "lucide-react";

export const CheckboxGroupContext = createContext(null);

const CheckboxContext = createContext({
  isSelected: false,
  isIndeterminate: false,
  isDisabled: false,
  variant: "primary",
  toggle: () => {},
  inputId: "",
});

function CheckboxRoot({
  children,
  className = "",
  value,
  isSelected: controlledSelected,
  defaultSelected = false,
  isIndeterminate = false,
  isDisabled: itemDisabled = false,
  variant: propVariant,
  onChange,
  name,
  ...props
}) {
  const group = useContext(CheckboxGroupContext);
  const inputId = useId();
  const [internalSelected, setInternalSelected] = useState(defaultSelected);

  const isSelected = group
    ? group.values.includes(value)
    : controlledSelected !== undefined
      ? controlledSelected
      : internalSelected;

  const isDisabled = Boolean(itemDisabled || group?.isDisabled);
  const variant = propVariant ?? group?.variant ?? "primary";

  const toggle = () => {
    if (isDisabled) return;
    if (group && value !== undefined) {
      group.toggleValue(value);
    } else {
      const next = !isSelected;
      if (controlledSelected === undefined) setInternalSelected(next);
      onChange?.(next);
    }
  };

  const ctx = useMemo(
    () => ({ isSelected, isIndeterminate, isDisabled, variant, toggle, inputId, name, value }),
    [isSelected, isIndeterminate, isDisabled, variant, inputId, name, value]
  );

  return (
    <CheckboxContext.Provider value={ctx}>
      <div
        data-slot="checkbox"
        data-selected={isSelected ? "true" : undefined}
        data-indeterminate={isIndeterminate ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        className={`flex flex-col gap-1 ${className}`.trim()}
        {...props}
      >
        {typeof children === "function" ? children({ isSelected, isIndeterminate, isDisabled }) : children}
      </div>
    </CheckboxContext.Provider>
  );
}

function CheckboxContent({ children, className = "", ...props }) {
  const { isSelected, isIndeterminate, isDisabled, toggle, inputId, name, value } =
    useContext(CheckboxContext);

  return (
    <label
      htmlFor={inputId}
      data-slot="checkbox-content"
      className={`inline-flex cursor-pointer items-center gap-2.5 text-sm text-[var(--text-primary)] select-none ${isDisabled ? "cursor-not-allowed opacity-45" : ""} ${className}`.trim()}
      {...props}
    >
      <input
        id={inputId}
        type="checkbox"
        name={name}
        value={value}
        checked={isSelected}
        disabled={isDisabled}
        aria-checked={isIndeterminate ? "mixed" : isSelected}
        onChange={toggle}
        className="peer sr-only"
      />
      {children}
    </label>
  );
}

function CheckboxControl({ children, className = "", ...props }) {
  const { isSelected, isIndeterminate, variant } = useContext(CheckboxContext);
  const active = isSelected || isIndeterminate;

  const boxClass = active
    ? variant === "secondary"
      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
      : "border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-[var(--text-inverse)]"
    : "border-[var(--border-strong)] bg-[var(--surface)] text-transparent";

  return (
    <span
      aria-hidden="true"
      data-slot="checkbox-control"
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--component-accent,#007AFF)] ${boxClass} ${className}`.trim()}
      {...props}
    >
      {children ?? <CheckboxIndicator />}
    </span>
  );
}

function CheckboxIndicator({ className = "" }) {
  const { isSelected, isIndeterminate } = useContext(CheckboxContext);

  if (isIndeterminate) {
    return <Minus className={`h-3.5 w-3.5 stroke-[2.5] ${className}`.trim()} aria-hidden="true" />;
  }
  if (isSelected) {
    return <Check className={`h-3.5 w-3.5 stroke-[2.5] ${className}`.trim()} aria-hidden="true" />;
  }
  return null;
}

export const HeroUiCheckbox = Object.assign(CheckboxRoot, {
  Content: CheckboxContent,
  Control: CheckboxControl,
  Indicator: CheckboxIndicator,
});

export default HeroUiCheckbox;
