import React, { createContext, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const ComboBoxContext = createContext({
  isOpen: false,
  setIsOpen: () => {},
  inputValue: '',
  setInputValue: () => {},
  selectedKey: null,
  setSelectedKey: () => {},
  items: [],
  filteredItems: [],
  activeIndex: -1,
  setActiveIndex: () => {},
  isDisabled: false,
  isInvalid: false,
  variant: 'primary',
  fullWidth: false,
  listboxId: '',
  inputRef: { current: null },
  selectItem: () => {},
});

export function ComboBoxRoot({
  items = [],
  selectedKey: controlledKey,
  defaultSelectedKey = null,
  onSelectionChange,
  inputValue: controlledInput,
  defaultInputValue = '',
  onInputChange,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  isDisabled = false,
  isInvalid = false,
  variant = 'primary',
  fullWidth = false,
  menuTrigger = 'focus',
  className = '',
  children,
  ...props
}) {
  const [internalKey, setInternalKey] = useState(defaultSelectedKey);
  const [internalInput, setInternalInput] = useState(defaultInputValue);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const listboxId = useId();

  const selectedKey = controlledKey !== undefined ? controlledKey : internalKey;
  const inputValue = controlledInput !== undefined ? controlledInput : internalInput;
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setIsOpen = (next) => {
    if (isDisabled) return;
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const setInputValue = (next) => {
    if (controlledInput === undefined) setInternalInput(next);
    onInputChange?.(next);
  };

  const setSelectedKey = (next) => {
    if (controlledKey === undefined) setInternalKey(next);
    onSelectionChange?.(next);
  };

  const itemList = useMemo(() => Array.from(items), [items]);
  const filteredItems = useMemo(() => {
    const query = inputValue.trim().toLowerCase();
    if (!query) return itemList;
    return itemList.filter((item) => {
      const label = typeof item === 'string' ? item : item.label || item.name || String(item.id);
      return label.toLowerCase().includes(query);
    });
  }, [itemList, inputValue]);

  const selectItem = (item) => {
    const key = typeof item === 'string' ? item : item.id;
    const label = typeof item === 'string' ? item : item.label || item.name || String(item.id);
    setSelectedKey(key);
    setInputValue(label);
    setIsOpen(false);
    setActiveIndex(-1);
  };

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const contextValue = useMemo(
    () => ({
      isOpen,
      setIsOpen,
      inputValue,
      setInputValue,
      selectedKey,
      setSelectedKey,
      items: itemList,
      filteredItems,
      activeIndex,
      setActiveIndex,
      isDisabled,
      isInvalid,
      variant,
      fullWidth,
      menuTrigger,
      listboxId,
      inputRef,
      selectItem,
    }),
    [
      isOpen,
      inputValue,
      selectedKey,
      itemList,
      filteredItems,
      activeIndex,
      isDisabled,
      isInvalid,
      variant,
      fullWidth,
      menuTrigger,
      listboxId,
    ],
  );

  return (
    <ComboBoxContext.Provider value={contextValue}>
      <div
        ref={containerRef}
        data-slot="combo-box"
        data-open={isOpen ? 'true' : undefined}
        data-disabled={isDisabled ? 'true' : undefined}
        data-invalid={isInvalid ? 'true' : undefined}
        className={`relative flex flex-col gap-1.5 ${fullWidth ? 'w-full' : 'w-64'} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </ComboBoxContext.Provider>
  );
}

ComboBoxRoot.displayName = 'HeroUI.ComboBox';

export function ComboBoxInputGroup({ className = '', children, ...props }) {
  const ctx = useContext(ComboBoxContext);
  const surfaceClass =
    ctx.variant === 'secondary'
      ? 'bg-[var(--sunken)] border-[var(--border)]'
      : 'bg-[var(--surface)] border-[var(--border-strong)]';

  return (
    <div
      data-slot="combo-box-input-group"
      className={`relative flex items-center rounded-xl border ${surfaceClass} ${
        ctx.isInvalid ? 'border-[var(--text-primary)]' : ''
      } ${ctx.isDisabled ? 'opacity-50' : ''} focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

ComboBoxInputGroup.displayName = 'HeroUI.ComboBox.InputGroup';

export function ComboBoxValue({ placeholder = 'Select an option…', className = '', ...props }) {
  const ctx = useContext(ComboBoxContext);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!ctx.isOpen) {
        ctx.setIsOpen(true);
        ctx.setActiveIndex(0);
      } else {
        ctx.setActiveIndex((prev) =>
          prev < ctx.filteredItems.length - 1 ? prev + 1 : 0,
        );
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!ctx.isOpen) {
        ctx.setIsOpen(true);
        ctx.setActiveIndex(ctx.filteredItems.length - 1);
      } else {
        ctx.setActiveIndex((prev) =>
          prev > 0 ? prev - 1 : ctx.filteredItems.length - 1,
        );
      }
    } else if (e.key === 'Enter' && ctx.isOpen && ctx.activeIndex >= 0) {
      e.preventDefault();
      const target = ctx.filteredItems[ctx.activeIndex];
      if (target) ctx.selectItem(target);
    } else if (e.key === 'Escape') {
      ctx.setIsOpen(false);
    }
  };

  return (
    <input
      ref={ctx.inputRef}
      type="text"
      role="combobox"
      aria-autocomplete="list"
      aria-expanded={ctx.isOpen}
      aria-controls={ctx.listboxId}
      aria-disabled={ctx.isDisabled || undefined}
      aria-invalid={ctx.isInvalid || undefined}
      disabled={ctx.isDisabled}
      value={ctx.inputValue}
      placeholder={placeholder}
      data-slot="combo-box-value"
      onFocus={() => {
        if (ctx.menuTrigger === 'focus') ctx.setIsOpen(true);
      }}
      onChange={(e) => {
        ctx.setInputValue(e.target.value);
        if (!ctx.isOpen) ctx.setIsOpen(true);
        ctx.setActiveIndex(0);
      }}
      onKeyDown={handleKeyDown}
      className={`w-full flex-1 bg-transparent px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none ${className}`.trim()}
      {...props}
    />
  );
}

ComboBoxValue.displayName = 'HeroUI.ComboBox.Value';

export function ComboBoxTrigger({ children, className = '', onClick, ...props }) {
  const ctx = useContext(ComboBoxContext);

  return (
    <button
      type="button"
      tabIndex={-1}
      disabled={ctx.isDisabled}
      aria-label={ctx.isOpen ? 'Close options' : 'Open options'}
      aria-expanded={ctx.isOpen}
      data-slot="combo-box-trigger"
      data-open={ctx.isOpen ? 'true' : undefined}
      onClick={(e) => {
        ctx.setIsOpen(!ctx.isOpen);
        ctx.inputRef.current?.focus();
        onClick?.(e);
      }}
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-r-xl text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children ?? (
        <ChevronDown
          data-slot="combo-box-trigger-default-icon"
          className={`h-4 w-4 transition-transform ${ctx.isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      )}
    </button>
  );
}

ComboBoxTrigger.displayName = 'HeroUI.ComboBox.Trigger';

export function ComboBoxPopover({ children, className = '', ...props }) {
  const ctx = useContext(ComboBoxContext);
  if (!ctx.isOpen) return null;

  return (
    <div
      id={ctx.listboxId}
      role="listbox"
      data-slot="combo-box-popover"
      className={`absolute top-full left-0 z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--elevated)] p-1 shadow-lg ${className}`.trim()}
      {...props}
    >
      {typeof children === 'function' ? children(ctx) : children}
    </div>
  );
}

ComboBoxPopover.displayName = 'HeroUI.ComboBox.Popover';

const HeroUiComboBox = Object.assign(ComboBoxRoot, {
  InputGroup: ComboBoxInputGroup,
  Value: ComboBoxValue,
  Trigger: ComboBoxTrigger,
  Popover: ComboBoxPopover,
  Context: ComboBoxContext,
});

export default HeroUiComboBox;
