import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";

const SheetContext = createContext({
  isOpen: false,
  placement: "bottom",
  isDismissable: true,
  isDetached: false,
  openSheet: () => {},
  closeSheet: () => {},
});

const PLACEMENT_CLASSES = {
  bottom: "inset-x-0 bottom-0 rounded-t-3xl border-t",
  top: "inset-x-0 top-0 rounded-b-3xl border-b",
  left: "inset-y-0 left-0 w-80 max-w-[85vw] rounded-r-3xl border-r",
  right: "inset-y-0 right-0 w-80 max-w-[85vw] rounded-l-3xl border-l",
};

function SheetRoot({
  children,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onClose,
  placement = "bottom",
  isDismissable = true,
  isDetached = false,
}) {
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const isOpen = controlledOpen !== undefined ? controlledOpen : innerOpen;

  const setOpen = (next) => {
    if (controlledOpen === undefined) setInnerOpen(next);
    onOpenChange?.(next);
    if (!next) onClose?.();
  };

  useEffect(() => {
    if (!isOpen || !isDismissable) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, isDismissable]);

  const ctx = useMemo(
    () => ({
      isOpen,
      placement,
      isDismissable,
      isDetached,
      openSheet: () => setOpen(true),
      closeSheet: () => setOpen(false),
    }),
    [isOpen, placement, isDismissable, isDetached],
  );

  return <SheetContext.Provider value={ctx}>{children}</SheetContext.Provider>;
}

function SheetTrigger({ children }) {
  const { openSheet } = useContext(SheetContext);
  if (!React.isValidElement(children)) return null;
  return React.cloneElement(children, {
    onClick: (e) => {
      children.props.onClick?.(e);
      openSheet();
    },
  });
}

function SheetClose({ children }) {
  const { closeSheet } = useContext(SheetContext);
  if (!React.isValidElement(children)) return null;
  return React.cloneElement(children, {
    onClick: (e) => {
      children.props.onClick?.(e);
      closeSheet();
    },
  });
}

function SheetBackdrop({ children, className = "" }) {
  const { isOpen, isDismissable, closeSheet } = useContext(SheetContext);
  if (!isOpen) return null;

  return (
    <div
      data-slot="sheet-overlay"
      className={`fixed inset-0 z-50 bg-black/40 ${className}`.trim()}
      onClick={(e) => {
        if (isDismissable && e.target === e.currentTarget) closeSheet();
      }}
    >
      {children}
    </div>
  );
}

function SheetContent({ children, className = "", ...props }) {
  const { placement, isDetached, closeSheet } = useContext(SheetContext);
  const placementClass = PLACEMENT_CLASSES[placement] ?? PLACEMENT_CLASSES.bottom;
  const detachedClass = isDetached ? "m-4 rounded-3xl border" : "";

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-slot="sheet-content"
      data-placement={placement}
      className={`fixed z-50 border-[var(--border)] bg-[var(--surface)] p-5 text-[var(--text-primary)] shadow-xl ${
        isDetached ? detachedClass : placementClass
      } ${className}`.trim()}
      {...props}
    >
      {children}
      <button
        type="button"
        aria-label="Close sheet"
        onClick={closeSheet}
        className="absolute right-4 top-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

function SheetHandle({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      data-slot="sheet-handle"
      className={`mx-auto mb-4 h-1.5 w-10 rounded-full bg-[var(--border-strong)] ${className}`.trim()}
    />
  );
}

function SheetHeader({ children, className = "" }) {
  return (
    <div data-slot="sheet-header" className={`mb-3 pr-8 ${className}`.trim()}>
      {children}
    </div>
  );
}

function SheetTitle({ children, className = "" }) {
  return (
    <h2
      data-slot="sheet-title"
      className={`text-base font-semibold text-[var(--text-primary)] ${className}`.trim()}
    >
      {children}
    </h2>
  );
}

function SheetBody({ children, className = "" }) {
  return (
    <div data-slot="sheet-body" className={`text-sm text-[var(--text-secondary)] ${className}`.trim()}>
      {children}
    </div>
  );
}

export const HeroUiSheet = Object.assign(SheetRoot, {
  Trigger: SheetTrigger,
  Close: SheetClose,
  Backdrop: SheetBackdrop,
  Content: SheetContent,
  Handle: SheetHandle,
  Header: SheetHeader,
  Title: SheetTitle,
  Body: SheetBody,
});

export default HeroUiSheet;
