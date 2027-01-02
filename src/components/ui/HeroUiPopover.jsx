import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const PopoverContext = createContext({
  isOpen: false,
  setOpen: () => {},
  containerRef: { current: null },
});

function PopoverRoot({
  children,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const containerRef = useRef(null);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = useCallback(
    (next) => {
      if (controlledOpen === undefined) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange]
  );

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setOpen]);

  const contextValue = useMemo(
    () => ({ isOpen, setOpen, containerRef }),
    [isOpen, setOpen]
  );

  return (
    <PopoverContext.Provider value={contextValue}>
      <div ref={containerRef} data-slot="popover-root" className="relative inline-block">
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

function PopoverTrigger({ children, className = "", onClick, ...props }) {
  const { isOpen, setOpen } = useContext(PopoverContext);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      data-slot="popover-trigger"
      onClick={(e) => {
        onClick?.(e);
        setOpen(!isOpen);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen(!isOpen);
        }
      }}
      className={`inline-flex cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function PopoverContent({
  children,
  className = "",
  placement = "bottom",
  isOpen: forcedOpen,
  ...props
}) {
  const ctx = useContext(PopoverContext);
  const open = forcedOpen !== undefined ? forcedOpen : ctx.isOpen;

  if (!open) return null;

  const placementClass =
    placement === "top"
      ? "bottom-full left-1/2 -translate-x-1/2 mb-2"
      : placement === "left"
        ? "right-full top-1/2 -translate-y-1/2 mr-2"
        : placement === "right"
          ? "left-full top-1/2 -translate-y-1/2 ml-2"
          : "top-full left-1/2 -translate-x-1/2 mt-2";

  return (
    <div
      data-slot="popover"
      data-placement={placement}
      className={`absolute z-40 min-w-[220px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-[var(--shadow-lg)] ${placementClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function PopoverArrow({ children, className = "", ...props }) {
  return (
    <div
      aria-hidden="true"
      data-slot="popover-overlay-arrow-group"
      className={`flex justify-center ${className}`.trim()}
      {...props}
    >
      {children ?? (
        <span
          data-slot="popover-overlay-arrow"
          className="h-2.5 w-2.5 rotate-45 border-l border-t border-[var(--border)] bg-[var(--surface)]"
        />
      )}
    </div>
  );
}

function PopoverDialog({ children, className = "", ...props }) {
  return (
    <div
      role="dialog"
      data-slot="popover-dialog"
      className={`flex flex-col gap-1.5 outline-none ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function PopoverHeading({ children, className = "", ...props }) {
  return (
    <h3
      data-slot="popover-heading"
      className={`m-0 text-sm font-semibold text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </h3>
  );
}

export const HeroUiPopover = Object.assign(PopoverRoot, {
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Arrow: PopoverArrow,
  Dialog: PopoverDialog,
  Heading: PopoverHeading,
});

export default HeroUiPopover;
