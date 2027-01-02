import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Search, X } from "lucide-react";

const SearchFieldContext = createContext({
  value: "",
  setValue: () => {},
  clear: () => {},
  isDisabled: false,
  variant: "primary",
});

function SearchFieldRoot({
  children,
  className = "",
  value: controlledValue,
  defaultValue = "",
  onChange,
  onClear,
  isDisabled = false,
  fullWidth = false,
  variant = "primary",
  ...props
}) {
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

  const clear = useCallback(() => {
    setValue("");
    onClear?.();
  }, [setValue, onClear]);

  const contextValue = useMemo(
    () => ({ value, setValue, clear, isDisabled, variant }),
    [value, setValue, clear, isDisabled, variant]
  );

  return (
    <SearchFieldContext.Provider value={contextValue}>
      <div
        data-slot="search-field"
        data-variant={variant}
        data-disabled={isDisabled ? "true" : undefined}
        className={`flex flex-col gap-1.5 ${fullWidth ? "w-full" : "w-64"} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </SearchFieldContext.Provider>
  );
}

function SearchFieldGroup({ children, className = "", ...props }) {
  const { variant, isDisabled } = useContext(SearchFieldContext);
  const surfaceClass =
    variant === "secondary"
      ? "border border-transparent bg-[var(--sunken)]"
      : "border border-[var(--border)] bg-[var(--surface)]";

  return (
    <div
      role="group"
      data-slot="search-field-group"
      className={`flex h-10 w-full items-center gap-2 rounded-xl px-3 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--component-accent,#007AFF)] ${surfaceClass} ${
        isDisabled ? "opacity-45" : ""
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function SearchFieldInput({ className = "", onChange, onKeyDown, ...props }) {
  const { value, setValue, clear, isDisabled } = useContext(SearchFieldContext);

  return (
    <input
      type="search"
      data-slot="search-field-input"
      value={value}
      disabled={isDisabled}
      onChange={(e) => {
        setValue(e.target.value);
        onChange?.(e);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && value) {
          e.preventDefault();
          clear();
        }
        onKeyDown?.(e);
      }}
      className={`min-w-0 flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none disabled:cursor-not-allowed [&::-webkit-search-cancel-button]:hidden ${className}`.trim()}
      {...props}
    />
  );
}

function SearchFieldSearchIcon({ children, className = "", ...props }) {
  if (children && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ...props,
      "data-slot": "search-field-search-icon",
      className: `h-4 w-4 shrink-0 text-[var(--text-subtle)] ${className}`.trim(),
    });
  }

  return (
    <Search
      aria-hidden="true"
      data-slot="search-field-search-icon"
      className={`h-4 w-4 shrink-0 text-[var(--text-subtle)] ${className}`.trim()}
      {...props}
    />
  );
}

function SearchFieldClearButton({ children, className = "", onClick, ...props }) {
  const { value, clear, isDisabled } = useContext(SearchFieldContext);
  if (!value) return null;

  return (
    <button
      type="button"
      aria-label="Clear search"
      data-slot="search-field-clear-button"
      disabled={isDisabled}
      onClick={(e) => {
        onClick?.(e);
        clear();
      }}
      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[var(--text-subtle)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children ?? <X className="h-3.5 w-3.5" />}
    </button>
  );
}

export const HeroUiSearchField = Object.assign(SearchFieldRoot, {
  Group: SearchFieldGroup,
  Input: SearchFieldInput,
  SearchIcon: SearchFieldSearchIcon,
  ClearButton: SearchFieldClearButton,
});

export default HeroUiSearchField;
