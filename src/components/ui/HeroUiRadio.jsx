import React, { createContext, useContext, useMemo } from "react";
import { useHeroUiRadioGroup } from "./HeroUiRadioGroup";

const RadioContext = createContext({
  isSelected: false,
  isDisabled: false,
  value: "",
  name: undefined,
  onSelect: () => {},
});

function RadioRoot({
  children,
  className = "",
  value = "",
  name,
  isDisabled: itemDisabled = false,
  ...props
}) {
  const group = useHeroUiRadioGroup();
  const isSelected = group.value === value;
  const isDisabled = group.isDisabled || itemDisabled;
  const resolvedName = name ?? group.name;

  const contextValue = useMemo(
    () => ({
      isSelected,
      isDisabled,
      value,
      name: resolvedName,
      onSelect: () => {
        if (!isDisabled) group.setValue(value);
      },
    }),
    [isSelected, isDisabled, value, resolvedName, group]
  );

  return (
    <RadioContext.Provider value={contextValue}>
      <div
        data-slot="radio"
        data-selected={isSelected ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        className={`flex flex-col gap-1 ${className}`.trim()}
        {...props}
      >
        {typeof children === "function"
          ? children({ isSelected, isDisabled })
          : children}
      </div>
    </RadioContext.Provider>
  );
}

function RadioContent({ children, className = "", ...props }) {
  const { isSelected, isDisabled, value, name, onSelect } = useContext(RadioContext);

  return (
    <label
      data-slot="radio-content"
      className={`inline-flex items-start gap-2.5 text-sm text-[var(--text-primary)] select-none ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${className}`.trim()}
      {...props}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={isSelected}
        disabled={isDisabled}
        onChange={onSelect}
        className="sr-only peer"
      />
      {typeof children === "function"
        ? children({ isSelected, isDisabled })
        : children}
    </label>
  );
}

function RadioControl({ children, className = "", ...props }) {
  const { isSelected } = useContext(RadioContext);

  return (
    <span
      data-slot="radio-control"
      data-selected={isSelected ? "true" : undefined}
      className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--component-accent,#007AFF)] ${
        isSelected
          ? "border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)]"
          : "border-[var(--border-strong)] bg-[var(--surface)]"
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}

function RadioIndicator({ children, className = "", ...props }) {
  const { isSelected, isDisabled } = useContext(RadioContext);

  const content =
    typeof children === "function" ? children({ isSelected, isDisabled }) : children;

  return (
    <span
      aria-hidden="true"
      data-slot="radio-indicator"
      className={`inline-flex h-1.5 w-1.5 rounded-full bg-white transition-transform duration-150 ${
        isSelected ? "scale-100" : "scale-0"
      } ${className}`.trim()}
      {...props}
    >
      {content}
    </span>
  );
}

export const HeroUiRadio = Object.assign(RadioRoot, {
  Content: RadioContent,
  Control: RadioControl,
  Indicator: RadioIndicator,
});

export default HeroUiRadio;
