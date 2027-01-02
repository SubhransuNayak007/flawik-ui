import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, X } from "lucide-react";

const AutocompleteContext = createContext({
  isOpen: false,
  setIsOpen: () => {},
  selectedKey: null,
  selectedLabel: "",
  selectItem: () => {},
  onClear: null,
  isDisabled: false,
  query: "",
  setQuery: () => {},
});

function AutocompleteRoot({
  children,
  className = "",
  fullWidth = false,
  variant = "primary",
  isDisabled = false,
  selectedKey: controlledKey,
  defaultSelectedKey = null,
  selectedLabel: controlledLabel,
  onSelectionChange,
  onClear,
  ...props
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalKey, setInternalKey] = useState(defaultSelectedKey);
  const [internalLabel, setInternalLabel] = useState(controlledLabel ?? "");
  const [query, setQuery] = useState("");
  const containerRef = useRef(null);

  const selectedKey = controlledKey !== undefined ? controlledKey : internalKey;
  const selectedLabel = controlledLabel !== undefined ? controlledLabel : internalLabel;

  useEffect(() => {
    if (!isOpen) return;
    const onDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const selectItem = (key, label) => {
    if (controlledKey === undefined) {
      setInternalKey(key);
      setInternalLabel(label ?? String(key));
    }
    onSelectionChange?.(key);
    setIsOpen(false);
    setQuery("");
  };

  const handleClear = () => {
    if (controlledKey === undefined) {
      setInternalKey(null);
      setInternalLabel("");
    }
    setQuery("");
    onSelectionChange?.(null);
    onClear?.();
  };

  const ctx = useMemo(
    () => ({
      isOpen,
      setIsOpen,
      selectedKey,
      selectedLabel,
      selectItem,
      onClear: handleClear,
      isDisabled,
      query,
      setQuery,
      variant,
    }),
    [isOpen, selectedKey, selectedLabel, isDisabled, query, variant]
  );

  return (
    <AutocompleteContext.Provider value={ctx}>
      <div
        ref={containerRef}
        data-slot="autocomplete"
        className={`relative ${fullWidth ? "w-full" : "w-64"} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </AutocompleteContext.Provider>
  );
}

function AutocompleteTrigger({ children, className = "", onClick, ...props }) {
  const { isOpen, setIsOpen, isDisabled, variant } = useContext(AutocompleteContext);
  const surfaceClass =
    variant === "secondary"
      ? "bg-[var(--sunken)] border-[var(--border)]"
      : "bg-[var(--surface)] border-[var(--border)]";

  return (
    <div
      role="combobox"
      aria-expanded={isOpen}
      aria-disabled={isDisabled || undefined}
      tabIndex={isDisabled ? -1 : 0}
      data-slot="autocomplete-trigger"
      onClick={(e) => {
        if (isDisabled) return;
        onClick?.(e);
        setIsOpen((o) => !o);
      }}
      onKeyDown={(e) => {
        if (isDisabled) return;
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
          e.preventDefault();
          setIsOpen(true);
        }
      }}
      className={`flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 text-sm text-[var(--text-primary)] shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${surfaceClass} ${isDisabled ? "cursor-not-allowed opacity-50" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function AutocompleteValue({ placeholder = "Select an option", className = "", ...props }) {
  const { selectedLabel } = useContext(AutocompleteContext);
  return (
    <span
      data-slot="autocomplete-value"
      className={`min-w-0 flex-1 truncate ${selectedLabel ? "text-[var(--text-primary)]" : "text-[var(--text-subtle)]"} ${className}`.trim()}
      {...props}
    >
      {selectedLabel || placeholder}
    </span>
  );
}

function AutocompleteClearButton({ className = "", ...props }) {
  const { selectedKey, onClear, isDisabled } = useContext(AutocompleteContext);
  if (!selectedKey) return null;

  return (
    <button
      type="button"
      aria-label="Clear selection"
      data-slot="autocomplete-clear-button"
      disabled={isDisabled}
      onClick={(e) => {
        e.stopPropagation();
        onClear?.();
      }}
      className={`flex h-5 w-5 items-center justify-center rounded-full text-[var(--text-subtle)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      <X className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}

function AutocompleteIndicator({ className = "", ...props }) {
  const { isOpen } = useContext(AutocompleteContext);
  return (
    <ChevronDown
      aria-hidden="true"
      data-slot="autocomplete-indicator"
      className={`h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-transform duration-150 ${isOpen ? "rotate-180" : ""} ${className}`.trim()}
      {...props}
    />
  );
}

function AutocompletePopover({ children, className = "", ...props }) {
  const { isOpen } = useContext(AutocompleteContext);
  if (!isOpen) return null;

  return (
    <div
      data-slot="autocomplete-popover"
      className={`absolute left-0 right-0 top-[calc(100%+6px)] z-40 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-[var(--shadow-lg)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function AutocompleteFilter({ children, className = "", ...props }) {
  const { query, setQuery } = useContext(AutocompleteContext);
  return (
    <div data-slot="autocomplete-filter" className={`space-y-1.5 ${className}`.trim()} {...props}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter options..."
        autoFocus
        className="h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--sunken)] px-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
      />
      {typeof children === "function" ? children(query) : children}
    </div>
  );
}

function AutocompleteList({ children, className = "", ...props }) {
  return (
    <ul
      role="listbox"
      data-slot="autocomplete-list"
      className={`max-h-52 overflow-y-auto space-y-0.5 ${className}`.trim()}
      {...props}
    >
      {children}
    </ul>
  );
}

function AutocompleteItem({ id, label, children, className = "", ...props }) {
  const { selectedKey, selectItem } = useContext(AutocompleteContext);
  const isSelected = selectedKey === id;
  const displayLabel = label ?? (typeof children === "string" ? children : String(id));

  return (
    <li
      role="option"
      aria-selected={isSelected}
      tabIndex={0}
      data-slot="autocomplete-item"
      onClick={() => selectItem(id, displayLabel)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectItem(id, displayLabel);
        }
      }}
      className={`flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
        isSelected
          ? "bg-[var(--component-accent,#007AFF)]/10 font-semibold text-[var(--component-accent,#007AFF)]"
          : "text-[var(--text-primary)] hover:bg-[var(--sunken)]"
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </li>
  );
}

export const HeroUiAutocomplete = Object.assign(AutocompleteRoot, {
  Trigger: AutocompleteTrigger,
  Value: AutocompleteValue,
  ClearButton: AutocompleteClearButton,
  Indicator: AutocompleteIndicator,
  Popover: AutocompletePopover,
  Filter: AutocompleteFilter,
  List: AutocompleteList,
  Item: AutocompleteItem,
});

export default HeroUiAutocomplete;
