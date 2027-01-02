import * as React from "react";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const DropdownContext = React.createContext(null);
const RadioGroupContext = React.createContext(null);
const SubContext = React.createContext(null);

function useDropdown() {
  const ctx = React.useContext(DropdownContext);
  if (!ctx) throw new Error("DropdownMenu components must be used within <DropdownMenu>.");
  return ctx;
}

export function DropdownMenu({ open: openProp, defaultOpen = false, onOpenChange, children }) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;
  const containerRef = React.useRef(null);
  const triggerRef = React.useRef(null);

  const setOpen = React.useCallback(
    (next) => {
      const value = typeof next === "function" ? next(open) : next;
      if (!isControlled) setUncontrolledOpen(value);
      onOpenChange?.(value);
    },
    [isControlled, onOpenChange, open]
  );

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus?.();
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
    <DropdownContext.Provider value={{ open, setOpen, triggerRef }}>
      <div ref={containerRef} data-slot="dropdown-menu" className="relative inline-block">
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

export function DropdownMenuPortal({ children }) {
  return <>{children}</>;
}

export function DropdownMenuTrigger({ asChild = false, onClick, className, children, ...props }) {
  const { open, setOpen, triggerRef } = useDropdown();

  const handleClick = (e) => {
    onClick?.(e);
    if (!e.defaultPrevented) setOpen((prev) => !prev);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      "data-slot": "dropdown-menu-trigger",
      "aria-haspopup": "menu",
      "aria-expanded": open,
      ref: triggerRef,
      onClick: (e) => {
        children.props.onClick?.(e);
        handleClick(e);
      },
      ...props,
    });
  }

  return (
    <button
      ref={triggerRef}
      type="button"
      data-slot="dropdown-menu-trigger"
      aria-haspopup="menu"
      aria-expanded={open}
      onClick={handleClick}
      className={cn(
        "inline-flex h-9 items-center justify-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-4 text-sm font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function DropdownMenuContent({
  className,
  align = "start",
  sideOffset = 6,
  style,
  children,
  ...props
}) {
  const { open } = useDropdown();
  if (!open) return null;

  const alignClass =
    align === "end" ? "right-0" : align === "center" ? "left-1/2 -translate-x-1/2" : "left-0";

  return (
    <div
      role="menu"
      data-slot="dropdown-menu-content"
      style={{ marginTop: sideOffset, ...style }}
      className={cn(
        "absolute top-full z-50 min-w-[11rem] rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-1 text-[var(--text-primary,#0A0A0A)] shadow-md",
        alignClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function DropdownMenuGroup({ className, ...props }) {
  return <div role="group" data-slot="dropdown-menu-group" className={className} {...props} />;
}

export function DropdownMenuItem({
  className,
  inset = false,
  variant = "default",
  disabled = false,
  onSelect,
  onClick,
  children,
  ...props
}) {
  const { setOpen } = useDropdown();

  const handleClick = (e) => {
    if (disabled) return;
    onClick?.(e);
    onSelect?.(e);
    if (!e.defaultPrevented) setOpen(false);
  };

  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      data-slot="dropdown-menu-item"
      data-inset={inset || undefined}
      data-variant={variant}
      onClick={handleClick}
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm text-[var(--text-primary,#0A0A0A)] outline-none select-none hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50",
        inset && "pl-8",
        variant === "destructive" && "font-semibold",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function DropdownMenuCheckboxItem({
  className,
  children,
  checked = false,
  onCheckedChange,
  disabled = false,
  ...props
}) {
  return (
    <button
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      disabled={disabled}
      data-slot="dropdown-menu-checkbox-item"
      onClick={() => !disabled && onCheckedChange?.(!checked)}
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-left text-sm text-[var(--text-primary,#0A0A0A)] outline-none select-none hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        {checked && <CheckIcon className="size-3.5 text-[var(--component-accent,#007AFF)]" />}
      </span>
      {children}
    </button>
  );
}

export function DropdownMenuRadioGroup({ value, onValueChange, children, ...props }) {
  return (
    <RadioGroupContext.Provider value={{ value, onValueChange }}>
      <div role="group" data-slot="dropdown-menu-radio-group" {...props}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

export function DropdownMenuRadioItem({
  className,
  value,
  children,
  disabled = false,
  ...props
}) {
  const ctx = React.useContext(RadioGroupContext);
  const checked = ctx?.value === value;

  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={checked}
      disabled={disabled}
      data-slot="dropdown-menu-radio-item"
      onClick={() => !disabled && ctx?.onValueChange?.(value)}
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-left text-sm text-[var(--text-primary,#0A0A0A)] outline-none select-none hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        {checked && (
          <CircleIcon className="size-2 fill-[var(--component-accent,#007AFF)] text-[var(--component-accent,#007AFF)]" />
        )}
      </span>
      {children}
    </button>
  );
}

export function DropdownMenuLabel({ className, inset = false, ...props }) {
  return (
    <div
      data-slot="dropdown-menu-label"
      className={cn(
        "px-2 py-1.5 text-xs font-semibold text-[var(--text-secondary,#525252)]",
        inset && "pl-8",
        className
      )}
      {...props}
    />
  );
}

export function DropdownMenuSeparator({ className, ...props }) {
  return (
    <div
      role="separator"
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-[var(--border,#E5E5E5)]", className)}
      {...props}
    />
  );
}

export function DropdownMenuShortcut({ className, ...props }) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn("ml-auto text-xs text-[var(--text-subtle,#737373)]", className)}
      {...props}
    />
  );
}

export function DropdownMenuSub({ children }) {
  const [open, setOpen] = React.useState(false);
  return (
    <SubContext.Provider value={{ open, setOpen }}>
      <div
        data-slot="dropdown-menu-sub"
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {children}
      </div>
    </SubContext.Provider>
  );
}

export function DropdownMenuSubTrigger({ className, inset = false, children, ...props }) {
  const sub = React.useContext(SubContext);
  return (
    <button
      type="button"
      data-slot="dropdown-menu-sub-trigger"
      aria-expanded={sub?.open}
      onClick={() => sub?.setOpen((o) => !o)}
      className={cn(
        "flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm text-[var(--text-primary,#0A0A0A)] outline-none select-none hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)]",
        inset && "pl-8",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-4 text-[var(--text-subtle,#737373)]" />
    </button>
  );
}

export function DropdownMenuSubContent({ className, children, ...props }) {
  const sub = React.useContext(SubContext);
  if (!sub?.open) return null;
  return (
    <div
      role="menu"
      data-slot="dropdown-menu-sub-content"
      className={cn(
        "absolute top-0 left-full z-50 ml-1 min-w-[9rem] rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-1 text-[var(--text-primary,#0A0A0A)] shadow-md",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default DropdownMenu;
