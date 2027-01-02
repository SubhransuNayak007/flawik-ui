import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  DURATION_INSTANT,
  SPRING_DEFAULT,
  SPRING_SNAPPY
} from "../../smooth-lib/animation";
const CHEVRON_ROTATION = 180;
const DROPDOWN_OFFSET = 4;
const STAGGER_DELAY = 0.02;
const ITEM_HOVER_X = 2;
const MENU_MAX_HEIGHT = 240;
const VIEWPORT_PAD = 8;
const positionOf = (rect, menuHeight = MENU_MAX_HEIGHT) => {
  const spaceBelow = window.innerHeight - rect.bottom - VIEWPORT_PAD;
  const spaceAbove = rect.top - VIEWPORT_PAD;
  const needed = Math.min(menuHeight, 120);
  const openUp = spaceBelow < needed && spaceAbove > spaceBelow;
  if (openUp) {
    const maxHeight2 = Math.max(
      80,
      Math.min(MENU_MAX_HEIGHT, spaceAbove - DROPDOWN_OFFSET)
    );
    return {
      bottom: window.innerHeight - rect.top + DROPDOWN_OFFSET,
      left: rect.left,
      maxHeight: maxHeight2,
      side: "top",
      top: null,
      width: rect.width
    };
  }
  const maxHeight = Math.max(
    80,
    Math.min(MENU_MAX_HEIGHT, spaceBelow - DROPDOWN_OFFSET)
  );
  return {
    bottom: null,
    left: rect.left,
    maxHeight,
    side: "bottom",
    top: rect.bottom + DROPDOWN_OFFSET,
    width: rect.width
  };
};
function Select({
  value: controlledValue,
  defaultValue,
  onValueChange,
  placeholder = "Select an option",
  disabled = false,
  required = false,
  name,
  options,
  groups,
  className,
  contentClassName,
  size = "default",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ref,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();
  const listboxId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [position, setPosition] = useState({
    bottom: null,
    left: 0,
    maxHeight: MENU_MAX_HEIGHT,
    side: "bottom",
    top: 0,
    width: 0
  });
  const triggerRef = useRef(null);
  const setTriggerRef = useCallback(
    (node) => {
      triggerRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref]
  );
  const wrapperRef = useRef(null);
  const portalRef = useRef(null);
  const selectedValue = controlledValue === void 0 ? internalValue : controlledValue;
  const syncPosition = useCallback((measuredHeight) => {
    if (!triggerRef.current) {
      return;
    }
    setPosition(
      positionOf(triggerRef.current.getBoundingClientRect(), measuredHeight)
    );
  }, []);
  const allOptions = (() => {
    const flat = [];
    if (options) {
      for (const opt of options) {
        flat.push(opt);
      }
    }
    if (groups) {
      for (const group of groups) {
        for (const opt of group.options) {
          flat.push(opt);
        }
      }
    }
    return flat;
  })();
  const optionId = (index) => `${listboxId}-option-${index}`;
  const activeOption = isOpen && focusedIndex >= 0 && focusedIndex < allOptions.length ? optionId(focusedIndex) : void 0;
  const selectedLabel = allOptions.find(
    (opt) => opt.value === selectedValue
  )?.label;
  const handleSelect = useCallback(
    (opt) => {
      if (opt.disabled) {
        return;
      }
      if (controlledValue === void 0) {
        setInternalValue(opt.value);
      }
      onValueChange?.(opt.value);
      setIsOpen(false);
      setFocusedIndex(-1);
      triggerRef.current?.focus();
    },
    [controlledValue, onValueChange]
  );
  const handleToggle = useCallback(() => {
    if (disabled) {
      return;
    }
    if (!isOpen) {
      syncPosition();
    }
    setIsOpen((prev) => !prev);
    setFocusedIndex(-1);
  }, [disabled, isOpen, syncPosition]);
  useEffect(() => {
    if (!(isOpen && triggerRef.current)) {
      return;
    }
    const updatePosition = () => {
      const menu = portalRef.current?.querySelector("[role='listbox']");
      const measured = menu instanceof HTMLElement ? menu.offsetHeight : void 0;
      syncPosition(measured);
    };
    updatePosition();
    const frame = window.requestAnimationFrame(updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isOpen, syncPosition]);
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleClickOutside = (event) => {
      const target = event.target;
      if (wrapperRef.current && !wrapperRef.current.contains(target) && portalRef.current && !portalRef.current.contains(target)) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!isOpen) {
        if ((event.key === "Enter" || event.key === " ") && document.activeElement === triggerRef.current) {
          event.preventDefault();
          handleToggle();
        }
        return;
      }
      if (event.key === "Escape") {
        setIsOpen(false);
        setFocusedIndex(-1);
        triggerRef.current?.focus();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setFocusedIndex(
          (prev) => prev < allOptions.length - 1 ? prev + 1 : 0
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setFocusedIndex(
          (prev) => prev > 0 ? prev - 1 : allOptions.length - 1
        );
      } else if (event.key === "Enter" && focusedIndex >= 0) {
        event.preventDefault();
        const opt = allOptions[focusedIndex];
        if (opt) {
          handleSelect(opt);
        }
      } else if (event.key === "Home") {
        event.preventDefault();
        setFocusedIndex(0);
      } else if (event.key === "End") {
        event.preventDefault();
        setFocusedIndex(allOptions.length - 1);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, allOptions, focusedIndex, handleSelect, handleToggle]);
  const renderItem = (opt, itemIndex) => {
    const isSelected = opt.value === selectedValue;
    const isFocused = itemIndex === focusedIndex;
    return <motion.div
      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
      exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, x: -8 }}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
      key={opt.value}
      transition={shouldReduceMotion ? DURATION_INSTANT : {
        ...SPRING_SNAPPY,
        delay: itemIndex * STAGGER_DELAY
      }}
      whileHover={shouldReduceMotion ? {} : { x: ITEM_HOVER_X }}
    >
        <button
      aria-selected={isSelected}
      className={cn(
        "relative flex pointer-coarse:min-h-(--sui-control-lg) w-full cursor-default select-none items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-left text-sm outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
        "transition-colors",
        opt.disabled ? "pointer-events-none opacity-50" : "hover:bg-muted hover:text-foreground",
        isFocused && "bg-muted text-foreground",
        isSelected && "font-medium"
      )}
      disabled={opt.disabled}
      id={optionId(itemIndex)}
      onClick={() => handleSelect(opt)}
      onMouseEnter={() => setFocusedIndex(itemIndex)}
      role="option"
      type="button"
    >
          <span className="flex-1 truncate">{opt.label}</span>

          {
      /* Animated checkmark */
    }
          <span className="absolute right-2 flex size-3.5 items-center justify-center">
            <AnimatePresence>
              {isSelected && <motion.span
      animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
      exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.95 }}
      initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.95 }}
      transition={shouldReduceMotion ? DURATION_INSTANT : {
        damping: 20,
        duration: 0.2,
        stiffness: 300,
        type: "spring"
      }}
    >
                  <Check className="size-4" />
                </motion.span>}
            </AnimatePresence>
          </span>
        </button>
      </motion.div>;
  };
  let globalIndex = 0;
  const openUp = position.side === "top";
  const enterY = openUp ? 4 : -4;
  const dropdownContent = <AnimatePresence>
      {isOpen ? <div ref={portalRef}>
          <motion.div
    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
    className={cn(
      "overlay-surface fixed z-[60] overflow-hidden rounded-(--sui-panel-radius) border bg-popover text-popover-foreground",
      openUp ? "origin-bottom" : "origin-top",
      contentClassName
    )}
    exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.15 },
      y: enterY
    }}
    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: enterY }}
    id={listboxId}
    role="listbox"
    style={{
      bottom: position.bottom === null ? void 0 : `${position.bottom}px`,
      left: `${position.left}px`,
      maxHeight: `${position.maxHeight}px`,
      top: position.top === null ? void 0 : `${position.top}px`,
      width: `${position.width}px`
    }}
    transition={shouldReduceMotion ? DURATION_INSTANT : SPRING_DEFAULT}
  >
            <div
    className="overflow-y-auto p-1"
    style={{ maxHeight: `${position.maxHeight}px` }}
  >
              {
    /* Flat options */
  }
              {options && options.length > 0 && (() => {
    const items = options.map((opt) => {
      const idx = globalIndex;
      globalIndex += 1;
      return renderItem(opt, idx);
    });
    return items;
  })()}

              {
    /* Grouped options */
  }
              {groups ? groups.map((group, groupIdx) => {
    const groupItems = group.options.map((opt) => {
      const idx = globalIndex;
      globalIndex += 1;
      return renderItem(opt, idx);
    });
    return <div key={group.label}>
                        {groupIdx > 0 && <div className="pointer-events-none -mx-1 my-1 h-px bg-border" />}
                        <div className="px-2 py-1.5 text-muted-foreground text-xs">
                          {group.label}
                        </div>
                        {groupItems}
                      </div>;
  }) : null}
            </div>
          </motion.div>
        </div> : null}
    </AnimatePresence>;
  return <>
      <div className="relative inline-block w-full" ref={wrapperRef}>
        {
    /* Hidden native input for form submission */
  }
        {name ? <input
    aria-hidden="true"
    name={name}
    required={required}
    tabIndex={-1}
    type="hidden"
    value={selectedValue}
  /> : null}

        <button
    {...props}
    aria-activedescendant={activeOption}
    aria-controls={isOpen ? listboxId : void 0}
    aria-expanded={isOpen}
    aria-haspopup="listbox"
    aria-label={ariaLabel}
    aria-labelledby={ariaLabelledBy}
    aria-required={required || void 0}
    className={cn(
      "state-transition focus-ring flex w-full cursor-pointer items-center justify-between gap-2 whitespace-nowrap rounded-md border border-input bg-card px-3 text-sm shadow-xs outline-none focus-visible:border-ring disabled:cursor-not-allowed disabled:opacity-50 data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground",
      size === "default" ? "h-(--sui-control)" : "h-(--sui-control-sm)",
      className
    )}
    data-placeholder={!selectedLabel || void 0}
    disabled={disabled}
    onClick={handleToggle}
    ref={setTriggerRef}
    role="combobox"
    type="button"
  >
          <span
    className={cn(
      "line-clamp-1 flex items-center gap-2 text-left",
      !selectedLabel && "text-muted-foreground"
    )}
  >
            {selectedLabel ?? placeholder}
          </span>

          {
    /* Animated chevron */
  }
          <motion.div
    animate={{ rotate: isOpen ? CHEVRON_ROTATION : 0 }}
    className="shrink-0"
    transition={shouldReduceMotion ? DURATION_INSTANT : { bounce: 0.05, duration: 0.25, type: "spring" }}
  >
            <ChevronDown className="size-4 opacity-50" />
          </motion.div>
        </button>
      </div>

      {typeof window === "undefined" ? null : createPortal(dropdownContent, document.body)}
    </>;
}
export {
  Select as default
};
