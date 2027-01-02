import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const ContextMenuContext = createContext(null);

export function ContextMenu({ children }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <ContextMenuContext.Provider value={{ open, setOpen, pos, setPos }}>
      {children}
    </ContextMenuContext.Provider>
  );
}

export function ContextMenuTrigger({ className, children, onContextMenu, ...props }) {
  const ctx = useContext(ContextMenuContext);
  if (!ctx) throw new Error("ContextMenuTrigger must be used within ContextMenu");

  return (
    <div
      data-slot="context-menu-trigger"
      onContextMenu={(e) => {
        onContextMenu?.(e);
        if (!e.defaultPrevented) {
          e.preventDefault();
          ctx.setPos({ x: e.clientX, y: e.clientY });
          ctx.setOpen(true);
        }
      }}
      className={cx("select-none", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function ContextMenuContent({ className, children, ...props }) {
  const ctx = useContext(ContextMenuContext);
  const menuRef = useRef(null);
  const isOpen = Boolean(ctx?.open);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e) => {
      if (!menuRef.current?.contains(e.target)) ctx?.setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") ctx?.setOpen(false);
    };
    const onScroll = () => ctx?.setOpen(false);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [isOpen, ctx]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={menuRef}
      role="menu"
      data-slot="context-menu-content"
      style={{ top: ctx.pos.y, left: ctx.pos.x }}
      className={cx(
        "fixed z-50 min-w-44 overflow-hidden rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-1 text-sm text-[var(--text-primary,#0A0A0A)] shadow-[var(--shadow-md)]",
        className
      )}
      {...props}
    >
      {children}
    </div>,
    document.body
  );
}

export function ContextMenuItem({ inset = false, disabled = false, onSelect, className, children, ...props }) {
  const ctx = useContext(ContextMenuContext);

  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      data-slot="context-menu-item"
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        ctx?.setOpen(false);
      }}
      className={cx(
        "relative flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-sm text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50",
        inset && "pl-7",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ContextMenuSeparator({ className, ...props }) {
  return (
    <div
      role="separator"
      data-slot="context-menu-separator"
      className={cx("-mx-1 my-1 h-px bg-[var(--border,#E5E5E5)]", className)}
      {...props}
    />
  );
}

export function ContextMenuShortcut({ className, ...props }) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cx("ml-auto text-xs text-[var(--text-subtle,#737373)]", className)}
      {...props}
    />
  );
}

export default ContextMenu;
