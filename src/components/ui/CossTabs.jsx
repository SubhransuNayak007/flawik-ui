import React, { useId, useState } from 'react';

/**
 * CossTabs — accessible tablist with default pill and underline variants plus arrow-key navigation.
 * Adapted from cosscom/ui (MIT).
 */
const DEFAULT_TABS = [
  {
    value: 'overview',
    label: 'Overview',
    content: 'The library holds forty-two quiet shelves and three resident cats.',
  },
  {
    value: 'residents',
    label: 'Residents',
    content: 'Miso prefers poetry, Juno watches maps, and Boba naps near the radiator.',
  },
  {
    value: 'hours',
    label: 'Hours',
    content: 'Open daily from nine in the morning until the last cat wakes up.',
  },
];

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]';

export default function CossTabs({
  tabs = DEFAULT_TABS,
  defaultValue = 'overview',
  variant = 'default',
  onValueChange,
}) {
  const [active, setActive] = useState(defaultValue);
  const baseId = useId();

  const select = (next) => {
    setActive(next);
    onValueChange?.(next);
  };

  const handleKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + tabs.length) % tabs.length;
    const nextTab = tabs[nextIndex];
    select(nextTab.value);
    const buttons = event.currentTarget.parentElement?.querySelectorAll('[role="tab"]');
    buttons?.[nextIndex]?.focus();
  };

  const activeTab = tabs.find((t) => t.value === active) ?? tabs[0];

  return (
    <div data-slot="tabs" className="flex w-full max-w-[360px] flex-col gap-3">
      <div
        role="tablist"
        data-slot="tabs-list"
        aria-orientation="horizontal"
        className={`inline-flex w-fit items-center gap-0.5 ${
          variant === 'underline'
            ? 'w-full border-b border-[var(--border)]'
            : 'rounded-lg bg-[var(--sunken)] p-0.5'
        }`}
      >
        {tabs.map((tab, index) => {
          const isActive = tab.value === active;
          return (
            <button
              key={tab.value}
              id={`${baseId}-tab-${tab.value}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${tab.value}`}
              tabIndex={isActive ? 0 : -1}
              data-slot="tabs-tab"
              data-active={isActive || undefined}
              onClick={() => select(tab.value)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`inline-flex h-8 cursor-pointer select-none items-center justify-center whitespace-nowrap px-3 text-[13px] font-semibold transition-[background-color,color,border-color] duration-150 ${focusRing} ${
                variant === 'underline'
                  ? `-mb-px border-b-2 ${
                      isActive
                        ? 'border-[var(--component-accent,#007AFF)] text-[var(--text-primary)]'
                        : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`
                  : `rounded-md ${
                      isActive
                        ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-xs'
                        : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel-${activeTab.value}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeTab.value}`}
        tabIndex={0}
        data-slot="tabs-content"
        className={`rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[13px] leading-relaxed text-[var(--text-secondary)] ${focusRing}`}
      >
        {activeTab.content}
      </div>
    </div>
  );
}
