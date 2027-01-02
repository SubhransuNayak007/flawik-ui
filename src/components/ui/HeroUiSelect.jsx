import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ChevronDown, X } from "lucide-react";
import { HeroUiListBoxContext } from "./HeroUiListBox";

const SelectContext = createContext({
  isOpen: false,
  setOpen: () => {},
  selectedKey: null,
  selectedLabel: "",
  selectKey: () => {},
  clearSelection: () => {},
  isDisabled: false,
  placeholder: "Select an option",
  variant: "primary",
});

function SelectRoot({
  children,
  className = "",
  selectedKey: controlledKey,
  defaultSelectedKey = null,
  onSelectionChange,
  onClear,
  placeholder = "Select an option",
  isDisabled = false,
  fullWidth = false,
  variant = "primary",
  ...props
}) {
  const [internalKey, setInternalKey] = useState(defaultSelectedKey);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedKey = controlledKey !== undefined ? controlledKey : internalKey;

  const selectKey = useCallback(
    (key) => {
      if (isDisabled) return;
      if (controlledKey === undefined) {
        setInternalKey(key);
      }
      onSelectionChange?.(key);
      setIsOpen(false);
    },
    [isDisabled, controlledKey, onSelectionChange]
  );

  const clearSelection = useCallback(() => {
    if (isDisabled) return;
    if (controlledKey === undefined) {
      setInternalKey(null);
    }
    onSelectionChange?.(null);
    onClear?.();
  }, [isDisabled, controlledKey, onSelectionChange, onClear]);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const contextValue = useMemo(
    () => ({
      isOpen,
      setOpen: setIsOpen,
      selectedKey,
      selectKey,
      clearSelection,
      isDisabled,
      placeholder,
      variant,
    }),
    [isOpen, selectedKey, selectKey, clearSelection, isDisabled, placeholder, variant]
  );

  const listBoxValue = useMemo(
    () => ({
      selectedKeys: selectedKey != null ? new Set([String(selectedKey)]) : new Set(),
      toggleKey: (key) => selectKey(key),
      selectionMode: "single",
      variant: "default",
    }),
    [selectedKey, selectKey]
  );

  return (
    <SelectContext.Provider value={contextValue}>
      <HeroUiListBoxContext.Provider value={listBoxValue}>
        <div
          ref={containerRef}
          data-slot="select"
          data-variant={variant}
          data-open={isOpen ? "true" : undefined}
          data-disabled={isDisabled ? "true" : undefined}
          className={`relative flex flex-col gap-1.5 ${
            fullWidth ? "w-full" : "w-64"
          } ${className}`.trim()}
          {...props}
        >
          {children}
        </div>
      </HeroUiListBoxContext.Provider>
    </SelectContext.Provider>
  );
}

function SelectTrigger({ children, className = "", onClick, onKeyDown, ...props }) {
  const { isOpen, setOpen, isDisabled, variant, clearSelection, selectedKey } =
    useContext(SelectContext);

  const surfaceClass =
    variant === "secondary"
      ? "border border-transparent bg-[var(--sunken)]"
      : "border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]";

  return (
    <button
      type="button"
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      disabled={isDisabled}
      data-slot="select-trigger"
      onClick={(e) => {
        onClick?.(e);
        if (!isDisabled) setOpen(!isOpen);
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if ((e.key === "Backspace" || e.key === "Delete") && !isOpen && selectedKey != null) {
          e.preventDefault();
          clearSelection();
        }
      }}
      className={`flex h-10 w-full items-center justify-between gap-2 rounded-xl px-3 text-left text-sm text-[var(--text-primary)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-45 ${surfaceClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

function SelectValue({ children, className = "", ...props }) {
  const { selectedKey, placeholder } = useContext(SelectContext);

  return (
    <span
      data-slot="select-value"
      data-placeholder={selectedKey == null ? "true" : undefined}
      className={`min-w-0 flex-1 truncate ${
        selectedKey == null ? "text-[var(--text-subtle)]" : "font-semibold text-[var(--text-primary)]"
      } ${className}`.trim()}
      {...props}
    >
      {children ?? (selectedKey != null ? String(selectedKey) : placeholder)}
    </span>
  );
}

function SelectIndicator({ children, className = "", ...props }) {
  const { isOpen } = useContext(SelectContext);

  if (children && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ...props,
      "data-slot": "select-indicator",
      "data-open": isOpen ? "true" : undefined,
      className: `h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-transform duration-200 ${
        isOpen ? "rotate-180" : ""
      } ${className}`.trim(),
    });
  }

  return (
    <ChevronDown
      aria-hidden="true"
      data-slot="select-default-indicator"
      data-open={isOpen ? "true" : undefined}
      className={`h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-transform duration-200 ${
        isOpen ? "rotate-180" : ""
      } ${className}`.trim()}
      {...props}
    />
  );
}

function SelectClearButton({ children, className = "", onClick, ...props }) {
  const { selectedKey, clearSelection, isDisabled } = useContext(SelectContext);
  if (selectedKey == null) return null;

  return (
    <span
      role="button"
      aria-label="Clear selection"
      data-slot="select-clear-button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isDisabled) clearSelection();
        onClick?.(e);
      }}
      onPointerDown={(e) => e.stopPropagation()}
      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[var(--text-subtle)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children ?? <X className="h-3.5 w-3.5" />}
    </span>
  );
}

function SelectPopover({ children, className = "", ...props }) {
  const { isOpen } = useContext(SelectContext);
  if (!isOpen) return null;

  return (
    <div
      data-slot="select-popover"
      className={`absolute top-full left-0 z-40 mt-1.5 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-lg)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export const HeroUiSelect = Object.assign(SelectRoot, {
  Trigger: SelectTrigger,
  Value: SelectValue,
  Indicator: SelectIndicator,
  ClearButton: SelectClearButton,
  Popover: SelectPopover,
});

export default HeroUiSelect;
