import React, { useState } from 'react';

/**
 * CossSegmentedControl — mutually exclusive option bar with keyboard arrow navigation and size variants.
 * Adapted from cosscom/ui (MIT).
 */
const SIZE_CLASSES = {
  sm: 'h-7 px-2 text-[12px]',
  default: 'h-8 px-3 text-[13px]',
  lg: 'h-9 px-3.5 text-[14px]',
};

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]';

export function SegmentedControl({
  size = 'default',
  className = '',
  children,
  ...props
}) {
  return (
    <div
      role="radiogroup"
      data-slot="segmented-control"
      data-size={size}
      className={`inline-flex w-fit items-center justify-center gap-0.5 rounded-lg bg-[var(--sunken)] p-0.5 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function SegmentedControlItem({
  checked = false,
  size = 'default',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      data-slot="segmented-control-item"
      data-checked={checked || undefined}
      data-size={size}
      className={`inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-md font-semibold transition-[background-color,color,box-shadow] duration-150 disabled:pointer-events-none disabled:opacity-45 ${SIZE_CLASSES[size] ?? SIZE_CLASSES.default} ${focusRing} ${
        checked
          ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-xs'
          : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

const DEFAULT_ITEMS = [
  { value: 'grid', label: 'Grid' },
  { value: 'list', label: 'List' },
  { value: 'notes', label: 'Notes' },
];

export default function CossSegmentedControl({
  items = DEFAULT_ITEMS,
  defaultValue = 'grid',
  size = 'default',
  ariaLabel = 'Library view mode',
  onValueChange,
}) {
  const [selected, setSelected] = useState(defaultValue);

  const select = (next) => {
    setSelected(next);
    onValueChange?.(next);
  };

  const handleKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + items.length) % items.length;
    const nextItem = items[nextIndex];
    select(nextItem.value);
    const buttons = event.currentTarget.parentElement?.querySelectorAll('[role="radio"]');
    buttons?.[nextIndex]?.focus();
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl size={size} aria-label={ariaLabel}>
        {items.map((item, index) => (
          <SegmentedControlItem
            key={item.value}
            size={size}
            checked={selected === item.value}
            tabIndex={selected === item.value ? 0 : -1}
            onClick={() => select(item.value)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            {item.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <p className="text-[12px] text-[var(--text-secondary)]">
        Showing library in <span className="font-semibold text-[var(--text-primary)]">{selected}</span> view
      </p>
    </div>
  );
}
