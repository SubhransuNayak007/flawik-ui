import * as React from "react";
import { CheckIcon, ChevronDownIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const SelectContext = React.createContext(null);

function useSelectContext() {
  const ctx = React.useContext(SelectContext);
  if (!ctx) throw new Error("Select components must be used within <Select>.");
  return ctx;
}

function collectLabels(children, map = {}) {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    if (child.type === SelectItem && child.props.value !== undefined) {
      map[child.props.value] = child.props.children;
    } else if (child.props.children) {
      collectLabels(child.props.children, map);
    }
  });
  return map;
}

export function Select({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  children,
}) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const value = valueProp !== undefined ? valueProp : uncontrolledValue;
  const open = openProp !== undefined ? openProp : uncontrolledOpen;
  const triggerRef = React.useRef(null);
  const contentRef = React.useRef(null);
  const listboxId = React.useId();
  const labels = React.useMemo(() => collectLabels(children), [children]);

  const setOpen = React.useCallback(
    (next) => {
      const val = typeof next === "function" ? next(open) : next;
      if (openProp === undefined) setUncontrolledOpen(val);
      onOpenChange?.(val);
    },
    [onOpenChange, open, openProp]
  );

  const selectValue = React.useCallback(
    (next) => {
      if (valueProp === undefined) setUncontrolledValue(next);
      onValueChange?.(next);
      setOpen(false);
      triggerRef.current?.focus();
    },
    [onValueChange, setOpen, valueProp]
  );

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (
        contentRef.current?.contains(e.target) ||
        triggerRef.current?.contains(e.target)
      ) {
        return;
      }
      setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, setOpen]);

  return (
    <SelectContext.Provider
      value={{
        value,
        selectValue,
        open,
        setOpen,
        disabled,
        triggerRef,
        contentRef,
        listboxId,
        labels,
      }}
    >
      <div data-slot="select" className="relative inline-flex w-fit">
        {children}
      </div>
    </SelectContext.Provider>
  );
}

export function SelectGroup({ className, ...props }) {
  return <div role="group" data-slot="select-group" className={cn("py-0.5", className)} {...props} />;
}

export function SelectValue({ placeholder = "Select...", className }) {
  const { value, labels } = useSelectContext();
  const display = value !== "" && value !== undefined ? labels[value] ?? value : null;

  return (
    <span
      data-slot="select-value"
      className={cn(
        "line-clamp-1 flex items-center gap-2",
        !display && "text-[var(--text-subtle,#737373)]",
        className
      )}
    >
      {display || placeholder}
    </span>
  );
}

export function SelectTrigger({
  className,
  size = "default",
  children,
  onClick,
  onKeyDown,
  ...props
}) {
  const { open, setOpen, disabled, triggerRef, listboxId } = useSelectContext();

  return (
    <button
      ref={triggerRef}
      type="button"
      role="combobox"
      aria-expanded={open}
      aria-controls={listboxId}
      aria-haspopup="listbox"
      disabled={disabled}
      data-slot="select-trigger"
      data-size={size}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && !disabled) setOpen((prev) => !prev);
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (!e.defaultPrevented && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
          e.preventDefault();
          setOpen(true);
        }
      }}
      className={cn(
        "flex w-fit items-center justify-between gap-2 rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-3 text-sm whitespace-nowrap text-[var(--text-primary,#0A0A0A)] shadow-xs transition-colors hover:bg-[var(--elevated,#FAFAFA)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" ? "h-8" : "h-9",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon
        aria-hidden="true"
        className="size-4 shrink-0 text-[var(--text-subtle,#737373)]"
      />
    </button>
  );
}

export function SelectContent({ className, children, ...props }) {
  const { open, contentRef, listboxId } = useSelectContext();
  if (!open) return null;

  return (
    <div
      ref={contentRef}
      id={listboxId}
      role="listbox"
      data-slot="select-content"
      className={cn(
        "absolute top-full left-0 z-50 mt-1.5 max-h-60 min-w-full overflow-x-hidden overflow-y-auto rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-1 text-[var(--text-primary,#0A0A0A)] shadow-md",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function SelectLabel({ className, ...props }) {
  return (
    <div
      data-slot="select-label"
      className={cn("px-2 py-1.5 text-xs font-semibold text-[var(--text-subtle,#737373)]", className)}
      {...props}
    />
  );
}

export function SelectItem({
  className,
  value,
  disabled = false,
  children,
  onClick,
  ...props
}) {
  const { value: selectedValue, selectValue } = useSelectContext();
  const isSelected = selectedValue === value;

  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      disabled={disabled}
      data-slot="select-item"
      data-state={isSelected ? "checked" : "unchecked"}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && !disabled) selectValue(value);
      }}
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-left text-sm whitespace-nowrap text-[var(--text-primary,#0A0A0A)] outline-none select-none hover:bg-[var(--sunken,#F5F5F5)] focus-visible:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50",
        isSelected && "font-semibold",
        className
      )}
      {...props}
    >
      <span className="line-clamp-1">{children}</span>
      {isSelected && (
        <span
          data-slot="select-item-indicator"
          className="absolute right-2 flex size-3.5 items-center justify-center text-[var(--component-accent,#007AFF)]"
        >
          <CheckIcon className="size-4" aria-hidden="true" />
        </span>
      )}
    </button>
  );
}

export function SelectSeparator({ className, ...props }) {
  return (
    <div
      role="separator"
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-[var(--border,#E5E5E5)]", className)}
      {...props}
    />
  );
}

export function SelectScrollUpButton() {
  return null;
}

export function SelectScrollDownButton() {
  return null;
}

export default Select;
