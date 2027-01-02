import React, { useState } from 'react';
import { Bookmark } from 'lucide-react';

/**
 * CossToggle — two-state pressable button with default and outline variants plus size options.
 * Adapted from cosscom/ui (MIT).
 */
const SIZE_CLASSES = {
  sm: 'h-7 min-w-7 px-2 text-[12px]',
  default: 'h-8 min-w-8 px-2.5 text-[13px]',
  lg: 'h-9 min-w-9 px-3 text-[14px]',
};

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]';

export function Toggle({
  pressed = false,
  onPressedChange,
  variant = 'outline',
  size = 'default',
  disabled = false,
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={pressed}
      data-slot="toggle"
      data-pressed={pressed || undefined}
      onClick={() => onPressedChange?.(!pressed)}
      className={`inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border font-semibold transition-[background-color,border-color,color] duration-150 disabled:pointer-events-none disabled:opacity-45 ${SIZE_CLASSES[size] ?? SIZE_CLASSES.default} ${focusRing} ${
        variant === 'outline'
          ? pressed
            ? 'border-[var(--border-strong)] bg-[var(--sunken)] text-[var(--text-primary)]'
            : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
          : pressed
            ? 'border-transparent bg-[var(--sunken)] text-[var(--text-primary)]'
            : 'border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default function CossToggle({
  label = 'Pin to shelf',
  defaultPressed = false,
  variant = 'outline',
  size = 'default',
  onPressedChange,
}) {
  const [pressed, setPressed] = useState(defaultPressed);

  const handleToggle = (next) => {
    setPressed(next);
    onPressedChange?.(next);
  };

  return (
    <Toggle
      pressed={pressed}
      variant={variant}
      size={size}
      onPressedChange={handleToggle}
    >
      <Bookmark
        className={`h-4 w-4 shrink-0 ${pressed ? 'fill-[var(--component-accent,#007AFF)] text-[var(--component-accent,#007AFF)]' : ''}`}
        aria-hidden="true"
      />
      <span>{pressed ? 'Pinned' : label}</span>
    </Toggle>
  );
}
