import React, { createContext, useContext, useId, useState } from "react";
import { ChevronDown } from "lucide-react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const AccordionContext = createContext(null);
const AccordionItemContext = createContext(null);

export function Accordion({
  type = "single",
  collapsible = false,
  value: controlledValue,
  defaultValue,
  onValueChange,
  className,
  children,
  ...props
}) {
  const isMultiple = type === "multiple";
  const [uncontrolled, setUncontrolled] = useState(() => {
    if (defaultValue !== undefined) return defaultValue;
    return isMultiple ? [] : "";
  });

  const value = controlledValue !== undefined ? controlledValue : uncontrolled;

  const isItemOpen = (itemValue) =>
    isMultiple ? Array.isArray(value) && value.includes(itemValue) : value === itemValue;

  const toggleItem = (itemValue) => {
    let next;
    if (isMultiple) {
      const list = Array.isArray(value) ? value : [];
      next = list.includes(itemValue)
        ? list.filter((v) => v !== itemValue)
        : [...list, itemValue];
    } else if (value === itemValue) {
      next = collapsible ? "" : value;
    } else {
      next = itemValue;
    }
    if (controlledValue === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };

  return (
    <AccordionContext.Provider value={{ isItemOpen, toggleItem }}>
      <div
        data-slot="accordion"
        className={cx("w-full text-[var(--text-primary,#0A0A0A)]", className)}
        {...props}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({ value, disabled = false, className, children, ...props }) {
  const ctx = useContext(AccordionContext);
  if (!ctx) throw new Error("AccordionItem must be used within Accordion");
  const triggerId = useId();
  const contentId = useId();
  const open = ctx.isItemOpen(value);

  return (
    <AccordionItemContext.Provider value={{ value, disabled, open, triggerId, contentId }}>
      <div
        data-slot="accordion-item"
        data-state={open ? "open" : "closed"}
        data-disabled={disabled ? "" : undefined}
        className={cx("border-b border-[var(--border,#E5E5E5)] last:border-b-0", className)}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

export function AccordionTrigger({ className, children, onClick, ...props }) {
  const accordion = useContext(AccordionContext);
  const item = useContext(AccordionItemContext);
  if (!accordion || !item) throw new Error("AccordionTrigger must be used within AccordionItem");

  return (
    <h3 className="m-0 flex">
      <button
        type="button"
        id={item.triggerId}
        aria-expanded={item.open}
        aria-controls={item.contentId}
        disabled={item.disabled}
        data-slot="accordion-trigger"
        data-state={item.open ? "open" : "closed"}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented && !item.disabled) {
            accordion.toggleItem(item.value);
          }
        }}
        className={cx(
          "flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50",
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <ChevronDown
          aria-hidden="true"
          className={cx(
            "pointer-events-none mt-0.5 size-4 shrink-0 text-[var(--text-subtle,#737373)] transition-transform duration-200",
            item.open && "rotate-180 text-[var(--component-accent,#007AFF)]"
          )}
        />
      </button>
    </h3>
  );
}

export function AccordionContent({ className, children, ...props }) {
  const item = useContext(AccordionItemContext);
  if (!item) throw new Error("AccordionContent must be used within AccordionItem");

  return (
    <div
      id={item.contentId}
      role="region"
      aria-labelledby={item.triggerId}
      hidden={!item.open}
      data-slot="accordion-content"
      data-state={item.open ? "open" : "closed"}
      className={cx(
        "overflow-hidden text-sm text-[var(--text-secondary,#525252)]",
        className
      )}
      {...props}
    >
      <div className="pt-0 pb-4 leading-relaxed">{children}</div>
    </div>
  );
}

export default Accordion;
