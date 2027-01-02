import React, { createContext, useContext, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";

const AccordionContext = createContext({
  expandedKeys: new Set(),
  toggleKey: () => {},
  variant: "default",
  hideSeparator: false,
  isDisabled: false,
});

const AccordionItemContext = createContext({
  itemKey: "",
  isExpanded: false,
  isDisabled: false,
});

function AccordionRoot({
  children,
  className = "",
  variant = "default",
  hideSeparator = false,
  allowsMultipleExpanded = false,
  isDisabled = false,
  defaultExpandedKeys,
  expandedKeys: controlledKeys,
  onExpandedChange,
  ...props
}) {
  const [internalKeys, setInternalKeys] = useState(
    () => new Set(defaultExpandedKeys ?? [])
  );

  const expandedKeys = useMemo(() => {
    if (controlledKeys !== undefined) {
      return controlledKeys instanceof Set ? controlledKeys : new Set(controlledKeys);
    }
    return internalKeys;
  }, [controlledKeys, internalKeys]);

  const toggleKey = (key) => {
    if (isDisabled) return;
    const next = new Set(expandedKeys);
    if (next.has(key)) {
      next.delete(key);
    } else {
      if (!allowsMultipleExpanded) {
        next.clear();
      }
      next.add(key);
    }
    if (controlledKeys === undefined) {
      setInternalKeys(next);
    }
    onExpandedChange?.(next);
  };

  const contextValue = useMemo(
    () => ({ expandedKeys, toggleKey, variant, hideSeparator, isDisabled }),
    [expandedKeys, variant, hideSeparator, isDisabled]
  );

  const baseClass =
    variant === "surface"
      ? "w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 shadow-[var(--shadow-sm)]"
      : "w-full";

  return (
    <AccordionContext.Provider value={contextValue}>
      <div
        data-slot="accordion"
        data-variant={variant}
        className={`${baseClass} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

function AccordionItem({
  children,
  className = "",
  id,
  value,
  isDisabled: itemDisabled = false,
  ...props
}) {
  const { expandedKeys, hideSeparator, isDisabled: groupDisabled } = useContext(AccordionContext);
  const itemKey = String(id ?? value ?? "");
  const isExpanded = expandedKeys.has(itemKey);
  const isDisabled = groupDisabled || itemDisabled;

  const itemContext = useMemo(
    () => ({ itemKey, isExpanded, isDisabled }),
    [itemKey, isExpanded, isDisabled]
  );

  const borderClass = hideSeparator
    ? ""
    : "border-b border-[var(--border)] last:border-b-0";

  return (
    <AccordionItemContext.Provider value={itemContext}>
      <div
        data-slot="accordion-item"
        data-expanded={isExpanded ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        data-hide-separator={hideSeparator ? "true" : undefined}
        className={`${borderClass} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

function AccordionHeading({ children, className = "", ...props }) {
  return (
    <h3
      data-slot="accordion-heading"
      className={`m-0 flex ${className}`.trim()}
      {...props}
    >
      {children}
    </h3>
  );
}

function AccordionTrigger({ children, className = "", onClick, ...props }) {
  const { toggleKey } = useContext(AccordionContext);
  const { itemKey, isExpanded, isDisabled } = useContext(AccordionItemContext);

  const handleClick = (e) => {
    if (isDisabled) return;
    onClick?.(e);
    toggleKey(itemKey);
  };

  return (
    <button
      type="button"
      data-slot="accordion-trigger"
      aria-expanded={isExpanded}
      aria-controls={`accordion-panel-${itemKey}`}
      id={`accordion-trigger-${itemKey}`}
      disabled={isDisabled}
      onClick={handleClick}
      className={`flex w-full items-center justify-between gap-3 py-4 text-left text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-45 rounded-lg ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

function AccordionIndicator({ children, className = "", ...props }) {
  const { isExpanded } = useContext(AccordionItemContext);

  if (children && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ...props,
      "data-slot": "accordion-indicator",
      "data-expanded": isExpanded ? "true" : undefined,
      className: `h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-transform duration-200 ${isExpanded ? "rotate-180 text-[var(--component-accent,#007AFF)]" : ""} ${className}`.trim(),
    });
  }

  return (
    <ChevronDown
      aria-hidden="true"
      data-slot="accordion-indicator"
      data-expanded={isExpanded ? "true" : undefined}
      className={`h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-transform duration-200 ${isExpanded ? "rotate-180 text-[var(--component-accent,#007AFF)]" : ""} ${className}`.trim()}
      {...props}
    />
  );
}

function AccordionPanel({ children, className = "", ...props }) {
  const { itemKey, isExpanded } = useContext(AccordionItemContext);

  if (!isExpanded) return null;

  return (
    <div
      role="region"
      id={`accordion-panel-${itemKey}`}
      aria-labelledby={`accordion-trigger-${itemKey}`}
      data-slot="accordion-panel"
      className={`pb-4 text-sm leading-relaxed text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function AccordionBody({ children, className = "", ...props }) {
  return (
    <div data-slot="accordion-body" className={className} {...props}>
      {children}
    </div>
  );
}

export const HeroUiAccordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Heading: AccordionHeading,
  Trigger: AccordionTrigger,
  Indicator: AccordionIndicator,
  Panel: AccordionPanel,
  Body: AccordionBody,
});

export default HeroUiAccordion;
