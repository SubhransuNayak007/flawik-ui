import React, { createContext, useContext, useId, useMemo, useRef, useState } from "react";

const TooltipContext = createContext({
  isOpen: false,
  tooltipId: undefined,
  open: () => {},
  close: () => {},
});

const PLACEMENT_CLASSES = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

function TooltipRoot({
  children,
  delay = 150,
  closeDelay = 80,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  className = "",
}) {
  const tooltipId = useId();
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const timerRef = useRef(null);
  const isOpen = controlledOpen !== undefined ? controlledOpen : innerOpen;

  const setOpen = (next) => {
    if (controlledOpen === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  };

  const open = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setOpen(true), delay);
  };

  const close = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setOpen(false), closeDelay);
  };

  const ctx = useMemo(() => ({ isOpen, tooltipId, open, close }), [isOpen, tooltipId]);

  return (
    <TooltipContext.Provider value={ctx}>
      <span
        data-slot="tooltip-root"
        className={`relative inline-flex items-center ${className}`.trim()}
        onMouseEnter={open}
        onMouseLeave={close}
        onFocus={open}
        onBlur={close}
      >
        {children}
      </span>
    </TooltipContext.Provider>
  );
}

function TooltipTrigger({ children, className = "", ...props }) {
  const { isOpen, tooltipId } = useContext(TooltipContext);
  return (
    <span
      data-slot="tooltip-trigger"
      aria-describedby={isOpen ? tooltipId : undefined}
      className={`inline-flex ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}

function TooltipContent({
  children,
  placement = "top",
  showArrow = false,
  className = "",
  ...props
}) {
  const { isOpen, tooltipId } = useContext(TooltipContext);
  if (!isOpen) return null;

  const placementClass = PLACEMENT_CLASSES[placement] ?? PLACEMENT_CLASSES.top;

  return (
    <div
      id={tooltipId}
      role="tooltip"
      data-slot="tooltip-content"
      data-placement={placement}
      className={`pointer-events-none absolute z-50 whitespace-nowrap rounded-xl border border-[var(--border)] bg-[var(--text-primary)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-inverse)] shadow-md ${placementClass} ${className}`.trim()}
      {...props}
    >
      {children}
      {showArrow && (
        <span
          aria-hidden="true"
          data-slot="tooltip-arrow"
          className={`absolute h-2 w-2 rotate-45 bg-[var(--text-primary)] ${
            placement === "bottom"
              ? "-top-1 left-1/2 -translate-x-1/2"
              : placement === "left"
                ? "-right-1 top-1/2 -translate-y-1/2"
                : placement === "right"
                  ? "-left-1 top-1/2 -translate-y-1/2"
                  : "-bottom-1 left-1/2 -translate-x-1/2"
          }`}
        />
      )}
    </div>
  );
}

export const HeroUiTooltip = Object.assign(TooltipRoot, {
  Trigger: TooltipTrigger,
  Content: TooltipContent,
});

export default HeroUiTooltip;
