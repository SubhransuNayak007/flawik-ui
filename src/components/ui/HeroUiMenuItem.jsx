import React, { createContext, useContext, useMemo } from "react";
import { Check, ChevronRight } from "lucide-react";
import { useHeroUiMenu } from "./HeroUiMenu";

const MenuItemContext = createContext({
  isSelected: false,
  isDisabled: false,
  hasSubmenu: false,
});

function MenuItemRoot({
  children,
  className = "",
  id,
  textValue,
  variant = "default",
  isDisabled = false,
  isSelected: forcedSelected,
  hasSubmenu = false,
  onAction,
  onClick,
  ...props
}) {
  const menu = useHeroUiMenu();
  const itemKey = String(id ?? textValue ?? "");
  const isSelected =
    forcedSelected !== undefined ? forcedSelected : menu.selectedKeys.has(itemKey);

  const role =
    menu.selectionMode === "multiple"
      ? "menuitemcheckbox"
      : menu.selectionMode === "single"
        ? "menuitemradio"
        : "menuitem";

  const handleActivate = (e) => {
    if (isDisabled) return;
    if (itemKey && menu.selectionMode !== "none") {
      menu.toggleKey(itemKey);
    }
    onAction?.(itemKey);
    menu.onAction?.(itemKey);
    onClick?.(e);
  };

  const handleKeyDown = (e) => {
    if (isDisabled) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleActivate(e);
    }
  };

  const contextValue = useMemo(
    () => ({ isSelected, isDisabled, hasSubmenu }),
    [isSelected, isDisabled, hasSubmenu]
  );

  return (
    <MenuItemContext.Provider value={contextValue}>
      <div
        role={role}
        tabIndex={isDisabled ? -1 : 0}
        aria-checked={role !== "menuitem" ? isSelected : undefined}
        aria-disabled={isDisabled ? "true" : undefined}
        aria-haspopup={hasSubmenu ? "menu" : undefined}
        data-slot="menu-item"
        data-variant={variant}
        data-selected={isSelected ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        onClick={handleActivate}
        onKeyDown={handleKeyDown}
        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors select-none hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] ${
          variant === "danger"
            ? "font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4"
            : isSelected
              ? "bg-[var(--sunken)] font-semibold text-[var(--text-primary)]"
              : "font-normal text-[var(--text-primary)]"
        } ${isDisabled ? "cursor-not-allowed opacity-45 hover:bg-transparent" : ""} ${className}`.trim()}
        {...props}
      >
        {typeof children === "function"
          ? children({ isSelected, isDisabled, hasSubmenu })
          : children}
      </div>
    </MenuItemContext.Provider>
  );
}

function MenuItemIndicator({ children, className = "", type = "checkmark", ...props }) {
  const { isSelected } = useContext(MenuItemContext);

  const content =
    typeof children === "function"
      ? children({ isSelected })
      : children ??
        (type === "dot" ? (
          <span
            aria-hidden="true"
            data-slot="menu-item-indicator--dot"
            className="h-2 w-2 rounded-full bg-[var(--component-accent,#007AFF)]"
          />
        ) : (
          <Check
            aria-hidden="true"
            data-slot="menu-item-indicator--checkmark"
            className="h-4 w-4 text-[var(--component-accent,#007AFF)]"
            strokeWidth={2.25}
          />
        ));

  return (
    <span
      aria-hidden="true"
      data-slot="menu-item-indicator"
      data-type={type}
      data-visible={isSelected ? "true" : undefined}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center transition-opacity ${
        isSelected ? "opacity-100" : "opacity-0"
      } ${className}`.trim()}
      {...props}
    >
      {content}
    </span>
  );
}

function MenuItemSubmenuIndicator({ children, className = "", ...props }) {
  const { hasSubmenu } = useContext(MenuItemContext);
  if (!hasSubmenu) return null;

  return (
    <span
      aria-hidden="true"
      data-slot="submenu-indicator"
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center text-[var(--text-subtle)] ${className}`.trim()}
      {...props}
    >
      {children ?? <ChevronRight className="h-4 w-4" />}
    </span>
  );
}

export const HeroUiMenuItem = Object.assign(MenuItemRoot, {
  Indicator: MenuItemIndicator,
  SubmenuIndicator: MenuItemSubmenuIndicator,
});

export default HeroUiMenuItem;
