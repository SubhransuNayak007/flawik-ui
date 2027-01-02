import * as React from "react";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const MenubarContext = React.createContext(null);
const MenuContext = React.createContext(null);
const RadioGroupContext = React.createContext(null);
const SubContext = React.createContext(null);

export function Menubar({ className, children, ...props }) {
  const [openMenuId, setOpenMenuId] = React.useState(null);
  const rootRef = React.useRef(null);

  React.useEffect(() => {
    if (!openMenuId) return;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpenMenuId(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenuId]);

  return (
    <MenubarContext.Provider value={{ openMenuId, setOpenMenuId }}>
      <div
        ref={rootRef}
        role="menubar"
        data-slot="menubar"
        className={cn(
          "flex h-9 items-center gap-1 rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-1 shadow-xs",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </MenubarContext.Provider>
  );
}

export function MenubarMenu({ children }) {
  const id = React.useId();
  return (
    <MenuContext.Provider value={{ id }}>
      <div data-slot="menubar-menu" className="relative">
        {children}
      </div>
    </MenuContext.Provider>
  );
}

export function MenubarGroup({ className, ...props }) {
  return <div role="group" data-slot="menubar-group" className={className} {...props} />;
}

export function MenubarPortal({ children }) {
  return <>{children}</>;
}

export function MenubarRadioGroup({ value, onValueChange, children, ...props }) {
  return (
    <RadioGroupContext.Provider value={{ value, onValueChange }}>
      <div role="group" data-slot="menubar-radio-group" {...props}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

export function MenubarTrigger({ className, children, ...props }) {
  const { openMenuId, setOpenMenuId } = React.useContext(MenubarContext);
  const { id } = React.useContext(MenuContext);
  const open = openMenuId === id;

  return (
    <button
      type="button"
      role="menuitem"
      aria-haspopup="menu"
      aria-expanded={open}
      data-slot="menubar-trigger"
      data-state={open ? "open" : "closed"}
      onClick={() => setOpenMenuId(open ? null : id)}
      onMouseEnter={() => {
        if (openMenuId && openMenuId !== id) setOpenMenuId(id);
      }}
      className={cn(
        "flex items-center rounded-sm px-2.5 py-1 text-sm font-semibold text-[var(--text-primary,#0A0A0A)] outline-none select-none hover:bg-[var(--sunken,#F5F5F5)] data-[state=open]:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function MenubarContent({
  className,
  align = "start",
  sideOffset = 8,
  style,
  children,
  ...props
}) {
  const { openMenuId } = React.useContext(MenubarContext);
  const { id } = React.useContext(MenuContext);
  if (openMenuId !== id) return null;

  return (
    <div
      role="menu"
      data-slot="menubar-content"
      style={{ marginTop: sideOffset, ...style }}
      className={cn(
        "absolute top-full z-50 min-w-[12rem] rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-1 text-[var(--text-primary,#0A0A0A)] shadow-md",
        align === "end" ? "right-0" : "left-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function MenubarItem({
  className,
  inset = false,
  disabled = false,
  onClick,
  onSelect,
  children,
  ...props
}) {
  const { setOpenMenuId } = React.useContext(MenubarContext);
  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      data-slot="menubar-item"
      onClick={(e) => {
        if (disabled) return;
        onClick?.(e);
        onSelect?.(e);
        if (!e.defaultPrevented) setOpenMenuId(null);
      }}
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm text-[var(--text-primary,#0A0A0A)] outline-none select-none hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50",
        inset && "pl-8",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function MenubarCheckboxItem({
  className,
  checked = false,
  onCheckedChange,
  children,
  ...props
}) {
  return (
    <button
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      data-slot="menubar-checkbox-item"
      onClick={() => onCheckedChange?.(!checked)}
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-left text-sm text-[var(--text-primary,#0A0A0A)] outline-none select-none hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)]",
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

export function MenubarRadioItem({ className, value, children, ...props }) {
  const ctx = React.useContext(RadioGroupContext);
  const checked = ctx?.value === value;
  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={checked}
      data-slot="menubar-radio-item"
      onClick={() => ctx?.onValueChange?.(value)}
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-left text-sm text-[var(--text-primary,#0A0A0A)] outline-none select-none hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)]",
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

export function MenubarLabel({ className, inset = false, ...props }) {
  return (
    <div
      data-slot="menubar-label"
      className={cn(
        "px-2 py-1.5 text-xs font-semibold text-[var(--text-secondary,#525252)]",
        inset && "pl-8",
        className
      )}
      {...props}
    />
  );
}

export function MenubarSeparator({ className, ...props }) {
  return (
    <div
      role="separator"
      data-slot="menubar-separator"
      className={cn("-mx-1 my-1 h-px bg-[var(--border,#E5E5E5)]", className)}
      {...props}
    />
  );
}

export function MenubarShortcut({ className, ...props }) {
  return (
    <span
      data-slot="menubar-shortcut"
      className={cn("ml-auto text-xs text-[var(--text-subtle,#737373)]", className)}
      {...props}
    />
  );
}

export function MenubarSub({ children }) {
  const [open, setOpen] = React.useState(false);
  return (
    <SubContext.Provider value={{ open, setOpen }}>
      <div
        data-slot="menubar-sub"
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {children}
      </div>
    </SubContext.Provider>
  );
}

export function MenubarSubTrigger({ className, inset = false, children, ...props }) {
  const sub = React.useContext(SubContext);
  return (
    <button
      type="button"
      data-slot="menubar-sub-trigger"
      aria-expanded={sub?.open}
      onClick={() => sub?.setOpen((o) => !o)}
      className={cn(
        "flex w-full cursor-default items-center rounded-sm px-2 py-1.5 text-left text-sm text-[var(--text-primary,#0A0A0A)] outline-none select-none hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)]",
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

export function MenubarSubContent({ className, children, ...props }) {
  const sub = React.useContext(SubContext);
  if (!sub?.open) return null;
  return (
    <div
      role="menu"
      data-slot="menubar-sub-content"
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

export default Menubar;
