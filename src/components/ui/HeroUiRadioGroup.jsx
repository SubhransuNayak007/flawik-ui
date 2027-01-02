import React, { createContext, useCallback, useContext, useId, useMemo, useState } from "react";

const RadioGroupContext = createContext({
  value: "",
  setValue: () => {},
  isDisabled: false,
  name: "",
});

export function HeroUiRadioGroup({
  children,
  className = "",
  value: controlledValue,
  defaultValue = "",
  onChange,
  name,
  orientation = "vertical",
  variant = "primary",
  isDisabled = false,
  "aria-label": ariaLabel = "Radio group",
  ...props
}) {
  const generatedName = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const setValue = useCallback(
    (next) => {
      if (isDisabled) return;
      if (controlledValue === undefined) {
        setInternalValue(next);
      }
      onChange?.(next);
    },
    [isDisabled, controlledValue, onChange]
  );

  const contextValue = useMemo(
    () => ({
      value,
      setValue,
      isDisabled,
      name: name ?? generatedName,
    }),
    [value, setValue, isDisabled, name, generatedName]
  );

  return (
    <RadioGroupContext.Provider value={contextValue}>
      <div
        role="radiogroup"
        aria-label={ariaLabel}
        aria-orientation={orientation}
        data-slot="radio-group"
        data-variant={variant}
        data-disabled={isDisabled ? "true" : undefined}
        className={`flex ${
          orientation === "horizontal" ? "flex-row flex-wrap gap-4" : "flex-col gap-2.5"
        } ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

export function useHeroUiRadioGroup() {
  return useContext(RadioGroupContext);
}

export default HeroUiRadioGroup;
