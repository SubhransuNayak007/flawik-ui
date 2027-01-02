import React, { createContext, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';

const DropdownContext = createContext({
  isOpen: false,
  setIsOpen: () => {},
  menuId: '',
  triggerRef: { current: null },
});

export function DropdownRoot({
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setIsOpen = (next) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  const contextValue = useMemo(
    () => ({ isOpen, setIsOpen, menuId, triggerRef }),
    [isOpen, menuId],
  );

  return (
    <DropdownContext.Provider value={contextValue}>
      <div ref={containerRef} className="relative inline-block">
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

DropdownRoot.displayName = 'HeroUI.Dropdown';

export function DropdownTrigger({ children, className = '', onClick, ...props }) {
  const ctx = useContext(DropdownContext);

  return (
    <button
      ref={ctx.triggerRef}
      type="button"
      aria-haspopup="menu"
      aria-expanded={ctx.isOpen}
      aria-controls={ctx.menuId}
      data-slot="dropdown-trigger"
      onClick={(e) => {
        ctx.setIsOpen(!ctx.isOpen);
        onClick?.(e);
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

DropdownTrigger.displayName = 'HeroUI.Dropdown.Trigger';

export function DropdownPopover({ placement = 'bottom', className = '', children, ...props }) {
  const ctx = useContext(DropdownContext);
  if (!ctx.isOpen) return null;

  const placementClass =
    placement === 'top'
      ? 'bottom-full mb-1.5 left-0'
      : placement === 'bottom-end'
        ? 'top-full mt-1.5 right-0'
        : 'top-full mt-1.5 left-0';

  return (
    <div
      data-slot="dropdown-popover"
      className={`absolute z-50 min-w-48 rounded-xl border border-[var(--border)] bg-[var(--elevated)] p-1 shadow-lg ${placementClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

DropdownPopover.displayName = 'HeroUI.Dropdown.Popover';

export function DropdownMenu({ className = '', children, ...props }) {
  const ctx = useContext(DropdownContext);

  return (
    <div
      id={ctx.menuId}
      role="menu"
      data-slot="dropdown-menu"
      className={`flex flex-col gap-0.5 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

DropdownMenu.displayName = 'HeroUI.Dropdown.Menu';

export function DropdownSection({ title, className = '', children, ...props }) {
  return (
    <div role="group" data-slot="dropdown-section" className={`flex flex-col gap-0.5 ${className}`.trim()} {...props}>
      {title ? (
        <span className="px-2.5 pt-2 pb-1 text-xs font-semibold text-[var(--text-subtle)]">
          {title}
        </span>
      ) : null}
      {children}
    </div>
  );
}

DropdownSection.displayName = 'HeroUI.Dropdown.Section';

export function DropdownItem({
  isDisabled = false,
  isSelected = false,
  onAction,
  className = '',
  children,
  onClick,
  ...props
}) {
  const ctx = useContext(DropdownContext);

  return (
    <button
      type="button"
      role="menuitem"
      disabled={isDisabled}
      data-selected={isSelected ? 'true' : undefined}
      data-slot="dropdown-item"
      onClick={(e) => {
        if (isDisabled) return;
        onAction?.();
        onClick?.(e);
        ctx.setIsOpen(false);
      }}
      className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:opacity-45 ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

DropdownItem.displayName = 'HeroUI.Dropdown.Item';

export function DropdownItemIndicator({ isSelected = false, children, className = '', ...props }) {
  if (!isSelected) return null;

  return (
    <span
      aria-hidden="true"
      data-slot="dropdown-item-indicator"
      className={`inline-flex shrink-0 text-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children || <Check className="h-3.5 w-3.5" />}
    </span>
  );
}

DropdownItemIndicator.displayName = 'HeroUI.Dropdown.ItemIndicator';

export function DropdownSubmenuIndicator({ children, className = '', ...props }) {
  return (
    <span
      aria-hidden="true"
      data-slot="dropdown-submenu-indicator"
      className={`inline-flex shrink-0 text-[var(--text-subtle)] ${className}`.trim()}
      {...props}
    >
      {children || <ChevronRight className="h-3.5 w-3.5" />}
    </span>
  );
}

DropdownSubmenuIndicator.displayName = 'HeroUI.Dropdown.SubmenuIndicator';

export function DropdownSubmenuTrigger({ children, ...props }) {
  return (
    <div data-slot="dropdown-submenu-trigger" {...props}>
      {children}
    </div>
  );
}

DropdownSubmenuTrigger.displayName = 'HeroUI.Dropdown.SubmenuTrigger';

const HeroUiDropdown = Object.assign(DropdownRoot, {
  Trigger: DropdownTrigger,
  Popover: DropdownPopover,
  Menu: DropdownMenu,
  Section: DropdownSection,
  Item: DropdownItem,
  ItemIndicator: DropdownItemIndicator,
  SubmenuIndicator: DropdownSubmenuIndicator,
  SubmenuTrigger: DropdownSubmenuTrigger,
});

export default HeroUiDropdown;
