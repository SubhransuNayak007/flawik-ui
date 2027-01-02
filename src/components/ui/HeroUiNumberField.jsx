import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";

const NumberFieldContext = createContext({
  value: 0,
  increment: () => {},
  decrement: () => {},
  setValue: () => {},
  isDisabled: false,
  canIncrement: true,
  canDecrement: true,
  variant: "primary",
});

function NumberFieldRoot({
  children,
  className = "",
  value: controlledValue,
  defaultValue = 0,
  onChange,
  minValue = -Infinity,
  maxValue = Infinity,
  step = 1,
  isDisabled = false,
  fullWidth = false,
  variant = "primary",
  ...props
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const clamp = useCallback(
    (next) => Math.min(Math.max(next, minValue), maxValue),
    [minValue, maxValue]
  );

  const setValue = useCallback(
    (next) => {
      if (isDisabled || Number.isNaN(next)) return;
      const clamped = clamp(next);
      if (controlledValue === undefined) {
        setInternalValue(clamped);
      }
      onChange?.(clamped);
    },
    [isDisabled, clamp, controlledValue, onChange]
  );

  const increment = useCallback(() => setValue(value + step), [setValue, value, step]);
  const decrement = useCallback(() => setValue(value - step), [setValue, value, step]);

  const canIncrement = !isDisabled && value + step <= maxValue;
  const canDecrement = !isDisabled && value - step >= minValue;

  const contextValue = useMemo(
    () => ({
      value,
      setValue,
      increment,
      decrement,
      isDisabled,
      canIncrement,
      canDecrement,
      variant,
    }),
    [value, setValue, increment, decrement, isDisabled, canIncrement, canDecrement, variant]
  );

  return (
    <NumberFieldContext.Provider value={contextValue}>
      <div
        data-slot="number-field"
        data-variant={variant}
        data-disabled={isDisabled ? "true" : undefined}
        className={`flex flex-col gap-1.5 ${fullWidth ? "w-full" : "w-fit"} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </NumberFieldContext.Provider>
  );
}

function NumberFieldGroup({ children, className = "", ...props }) {
  const { variant, isDisabled } = useContext(NumberFieldContext);
  const borderClass =
    variant === "secondary"
      ? "border border-transparent bg-[var(--sunken)]"
      : "border border-[var(--border)] bg-[var(--surface)]";

  return (
    <div
      role="group"
      data-slot="number-field-group"
      className={`inline-flex items-center overflow-hidden rounded-xl transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--component-accent,#007AFF)] ${borderClass} ${
        isDisabled ? "opacity-45" : ""
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function NumberFieldInput({ className = "", onChange, onKeyDown, ...props }) {
  const { value, setValue, increment, decrement, isDisabled } = useContext(NumberFieldContext);

  const handleChange = (e) => {
    const parsed = Number(e.target.value);
    if (!Number.isNaN(parsed)) {
      setValue(parsed);
    }
    onChange?.(e);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      increment();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      decrement();
    }
    onKeyDown?.(e);
  };

  return (
    <input
      type="text"
      inputMode="decimal"
      data-slot="number-field-input"
      value={String(value)}
      disabled={isDisabled}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      className={`h-9 w-20 bg-transparent px-3 text-center text-sm font-semibold text-[var(--text-primary)] tabular-nums focus:outline-none disabled:cursor-not-allowed ${className}`.trim()}
      {...props}
    />
  );
}

function NumberFieldDecrementButton({ children, className = "", onClick, ...props }) {
  const { decrement, canDecrement } = useContext(NumberFieldContext);

  return (
    <button
      type="button"
      slot="decrement"
      aria-label="Decrease value"
      data-slot="number-field-decrement-button"
      disabled={!canDecrement}
      onClick={(e) => {
        onClick?.(e);
        decrement();
      }}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border-r border-[var(--border)] text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-40 ${className}`.trim()}
      {...props}
    >
      {children && React.isValidElement(children) ? (
        children
      ) : (
        <Minus
          aria-hidden="true"
          data-slot="number-field-decrement-button-icon"
          className="h-3.5 w-3.5"
        />
      )}
    </button>
  );
}

function NumberFieldIncrementButton({ children, className = "", onClick, ...props }) {
  const { increment, canIncrement } = useContext(NumberFieldContext);

  return (
    <button
      type="button"
      slot="increment"
      aria-label="Increase value"
      data-slot="number-field-increment-button"
      disabled={!canIncrement}
      onClick={(e) => {
        onClick?.(e);
        increment();
      }}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border-l border-[var(--border)] text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-40 ${className}`.trim()}
      {...props}
    >
      {children && React.isValidElement(children) ? (
        children
      ) : (
        <Plus
          aria-hidden="true"
          data-slot="number-field-increment-button-icon"
          className="h-3.5 w-3.5"
        />
      )}
    </button>
  );
}

export const HeroUiNumberField = Object.assign(NumberFieldRoot, {
  Group: NumberFieldGroup,
  Input: NumberFieldInput,
  IncrementButton: NumberFieldIncrementButton,
  DecrementButton: NumberFieldDecrementButton,
});

export default HeroUiNumberField;
