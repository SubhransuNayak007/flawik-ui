import React, { createContext, useContext, useId, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const DisclosureContext = createContext({
  isExpanded: false,
  toggle: () => {},
  isDisabled: false,
  panelId: '',
  triggerId: '',
});

export function DisclosureRoot({
  isExpanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  isDisabled = false,
  className = '',
  children,
  ...props
}) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const triggerId = useId();
  const panelId = useId();

  const isExpanded = controlledExpanded !== undefined ? controlledExpanded : internalExpanded;

  const toggle = () => {
    if (isDisabled) return;
    const next = !isExpanded;
    if (controlledExpanded === undefined) setInternalExpanded(next);
    onExpandedChange?.(next);
  };

  const contextValue = useMemo(
    () => ({ isExpanded, toggle, isDisabled, panelId, triggerId }),
    [isExpanded, isDisabled, panelId, triggerId],
  );

  return (
    <DisclosureContext.Provider value={contextValue}>
      <div
        data-slot="disclosure"
        data-expanded={isExpanded ? 'true' : undefined}
        data-disabled={isDisabled ? 'true' : undefined}
        className={`w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </DisclosureContext.Provider>
  );
}

DisclosureRoot.displayName = 'HeroUI.Disclosure';

export function DisclosureHeading({ children, className = '', ...props }) {
  return (
    <h3
      data-slot="disclosure-heading"
      className={`m-0 flex ${className}`.trim()}
      {...props}
    >
      {children}
    </h3>
  );
}

DisclosureHeading.displayName = 'HeroUI.Disclosure.Heading';

export function DisclosureTrigger({ children, className = '', onClick, ...props }) {
  const ctx = useContext(DisclosureContext);

  return (
    <button
      id={ctx.triggerId}
      type="button"
      disabled={ctx.isDisabled}
      aria-expanded={ctx.isExpanded}
      aria-controls={ctx.panelId}
      data-slot="disclosure-trigger"
      onClick={(e) => {
        ctx.toggle();
        onClick?.(e);
      }}
      className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:opacity-50 ${className}`.trim()}
      {...props}
    >
      {typeof children === 'function' ? children({ isExpanded: ctx.isExpanded }) : children}
    </button>
  );
}

DisclosureTrigger.displayName = 'HeroUI.Disclosure.Trigger';

export function DisclosureIndicator({ children, className = '', ...props }) {
  const ctx = useContext(DisclosureContext);

  return (
    <span
      aria-hidden="true"
      data-slot="disclosure-indicator"
      data-expanded={ctx.isExpanded ? 'true' : undefined}
      className={`inline-flex shrink-0 text-[var(--text-secondary)] transition-transform ${
        ctx.isExpanded ? 'rotate-180' : ''
      } ${className}`.trim()}
      {...props}
    >
      {children || <ChevronDown className="h-4 w-4" />}
    </span>
  );
}

DisclosureIndicator.displayName = 'HeroUI.Disclosure.Indicator';

export function DisclosureContent({ children, className = '', ...props }) {
  const ctx = useContext(DisclosureContext);

  return (
    <div
      id={ctx.panelId}
      role="region"
      aria-labelledby={ctx.triggerId}
      hidden={!ctx.isExpanded}
      data-slot="disclosure-content"
      data-expanded={ctx.isExpanded ? 'true' : undefined}
      className={`grid transition-[grid-template-rows] duration-200 ${
        ctx.isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      } ${className}`.trim()}
      {...props}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

DisclosureContent.displayName = 'HeroUI.Disclosure.Content';

export function DisclosureBody({ children, className = '', ...props }) {
  return (
    <div
      data-slot="disclosure-body"
      className={`border-t border-[var(--border)] px-4 py-3 text-sm leading-relaxed text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

DisclosureBody.displayName = 'HeroUI.Disclosure.Body';

const HeroUiDisclosure = Object.assign(DisclosureRoot, {
  Heading: DisclosureHeading,
  Trigger: DisclosureTrigger,
  Content: DisclosureContent,
  Body: DisclosureBody,
  Indicator: DisclosureIndicator,
});

export default HeroUiDisclosure;
