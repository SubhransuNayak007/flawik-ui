import React, { createContext, useContext, useMemo, useState } from 'react';
import { Check } from 'lucide-react';

const ColorSwatchPickerContext = createContext({
  value: undefined,
  onChange: () => {},
  size: 'md',
  variant: 'circle',
  isDisabled: false,
});

const ColorSwatchPickerItemContext = createContext({
  color: '',
  isSelected: false,
  isDisabled: false,
});

const SIZE_CLASSES = {
  xs: 'h-5 w-5',
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
  xl: 'h-12 w-12',
};

const LAYOUT_CLASSES = {
  grid: 'grid grid-cols-5 gap-2',
  stack: 'flex flex-wrap items-center gap-2',
};

function parseLuminance(color) {
  if (!color || typeof color !== 'string') return 0;
  const trimmed = color.trim();
  const hexMatch = trimmed.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) {
      hex = hex
        .split('')
        .map((c) => c + c)
        .join('');
    }
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  const rgbMatch = trimmed.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (rgbMatch) {
    const r = Number(rgbMatch[1]);
    const g = Number(rgbMatch[2]);
    const b = Number(rgbMatch[3]);
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  return 0.3;
}

export function ColorSwatchPickerRoot({
  value: controlledValue,
  defaultValue,
  onChange,
  layout = 'stack',
  size = 'md',
  variant = 'circle',
  isDisabled = false,
  className = '',
  children,
  'aria-label': ariaLabel = 'Color swatch picker',
  ...props
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  const handleChange = (nextColor) => {
    if (isDisabled) return;
    if (!isControlled) setInternalValue(nextColor);
    onChange?.(nextColor);
  };

  const contextValue = useMemo(
    () => ({ value, onChange: handleChange, size, variant, isDisabled }),
    [value, size, variant, isDisabled],
  );

  return (
    <ColorSwatchPickerContext.Provider value={contextValue}>
      <div
        role="listbox"
        aria-label={ariaLabel}
        aria-disabled={isDisabled || undefined}
        data-slot="color-swatch-picker"
        data-layout={layout}
        className={`${LAYOUT_CLASSES[layout] || LAYOUT_CLASSES.stack} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </ColorSwatchPickerContext.Provider>
  );
}

ColorSwatchPickerRoot.displayName = 'HeroUI.ColorSwatchPicker';

export function ColorSwatchPickerItem({
  color,
  isDisabled: itemDisabled = false,
  className = '',
  children,
  'aria-label': ariaLabel,
  onClick,
  ...props
}) {
  const ctx = useContext(ColorSwatchPickerContext);
  const isSelected = ctx.value === color;
  const isDisabled = ctx.isDisabled || itemDisabled;
  const sizeClass = SIZE_CLASSES[ctx.size] || SIZE_CLASSES.md;
  const radiusClass = ctx.variant === 'square' ? 'rounded-md' : 'rounded-full';

  const itemContextValue = useMemo(
    () => ({ color, isSelected, isDisabled }),
    [color, isSelected, isDisabled],
  );

  return (
    <ColorSwatchPickerItemContext.Provider value={itemContextValue}>
      <button
        type="button"
        role="option"
        aria-selected={isSelected}
        aria-label={ariaLabel || color}
        disabled={isDisabled}
        data-slot="color-swatch-picker-item"
        data-selected={isSelected ? 'true' : undefined}
        data-disabled={isDisabled ? 'true' : undefined}
        onClick={(e) => {
          if (!isDisabled) ctx.onChange(color);
          onClick?.(e);
        }}
        style={{ '--color-swatch-current': color }}
        className={`relative inline-flex shrink-0 items-center justify-center border transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${sizeClass} ${radiusClass} ${
          isSelected
            ? 'border-[var(--component-accent,#007AFF)] ring-2 ring-[var(--component-accent,#007AFF)] ring-offset-2 ring-offset-[var(--bg)]'
            : 'border-[var(--border-strong)] hover:scale-105'
        } ${isDisabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer'} ${className}`.trim()}
        {...props}
      >
        {typeof children === 'function'
          ? children({ color, isSelected, isDisabled })
          : children}
      </button>
    </ColorSwatchPickerItemContext.Provider>
  );
}

ColorSwatchPickerItem.displayName = 'HeroUI.ColorSwatchPicker.Item';

export function ColorSwatchPickerSwatch({ className = '', style, ...props }) {
  const ctx = useContext(ColorSwatchPickerContext);
  const item = useContext(ColorSwatchPickerItemContext);
  const radiusClass = ctx.variant === 'square' ? 'rounded-[inherit]' : 'rounded-full';

  return (
    <span
      aria-hidden="true"
      data-slot="color-swatch-picker-swatch"
      className={`block h-full w-full ${radiusClass} ${className}`.trim()}
      style={{ backgroundColor: item.color, ...style }}
      {...props}
    />
  );
}

ColorSwatchPickerSwatch.displayName = 'HeroUI.ColorSwatchPicker.Swatch';

export function ColorSwatchPickerIndicator({ children, className = '', ...props }) {
  const item = useContext(ColorSwatchPickerItemContext);
  if (!item.isSelected) return null;

  const isLightColor = parseLuminance(item.color) > 0.5;
  const content =
    typeof children === 'function'
      ? children(item)
      : children || <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />;

  return (
    <span
      aria-hidden="true"
      data-slot="color-swatch-picker-indicator"
      data-light-color={isLightColor ? 'true' : undefined}
      className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
        isLightColor ? 'text-[var(--text-primary)]' : 'text-[var(--text-inverse)]'
      } ${className}`.trim()}
      {...props}
    >
      {content}
    </span>
  );
}

ColorSwatchPickerIndicator.displayName = 'HeroUI.ColorSwatchPicker.Indicator';

const HeroUiColorSwatchPicker = Object.assign(ColorSwatchPickerRoot, {
  Item: ColorSwatchPickerItem,
  Swatch: ColorSwatchPickerSwatch,
  Indicator: ColorSwatchPickerIndicator,
});

export default HeroUiColorSwatchPicker;
