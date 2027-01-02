import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

const ColorPickerContext = createContext({
  isOpen: false,
  setIsOpen: () => {},
});

function ColorPickerRoot({
  children,
  className = "",
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  ...props
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const rootRef = useRef(null);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setIsOpen = (next) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setIsOpen(false);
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

  const ctx = useMemo(() => ({ isOpen, setIsOpen }), [isOpen]);

  return (
    <ColorPickerContext.Provider value={ctx}>
      <div
        ref={rootRef}
        data-slot="color-picker"
        className={`relative inline-flex ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </ColorPickerContext.Provider>
  );
}

function ColorPickerTrigger({ children, className = "", onClick, ...props }) {
  const { isOpen, setIsOpen } = useContext(ColorPickerContext);

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      data-slot="color-picker-trigger"
      onClick={(e) => {
        onClick?.(e);
        setIsOpen(!isOpen);
      }}
      className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-semibold text-[var(--text-primary)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

function ColorPickerPopover({ children, className = "", ...props }) {
  const { isOpen } = useContext(ColorPickerContext);
  if (!isOpen) return null;

  return (
    <div
      data-slot="color-picker-popover"
      className={`absolute left-0 top-[calc(100%+8px)] z-40 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow-lg)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export const HeroUiColorPicker = Object.assign(ColorPickerRoot, {
  Trigger: ColorPickerTrigger,
  Popover: ColorPickerPopover,
});

export default HeroUiColorPicker;
