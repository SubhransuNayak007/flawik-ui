import React from 'react';

const SHAPE_CLASSES = {
  circle: 'rounded-full',
  square: 'rounded-md',
};

const SIZE_CLASSES = {
  xs: 'h-4 w-4',
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
  xl: 'h-12 w-12',
};

export function HeroUiColorSwatch({
  color,
  colorName,
  shape = 'circle',
  size = 'md',
  className = '',
  style,
  'aria-label': ariaLabel,
  ...props
}) {
  const label = ariaLabel || colorName || (color ? `Color ${color}` : 'Color swatch');
  const shapeClass = SHAPE_CLASSES[shape] || SHAPE_CLASSES.circle;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <span
      role="img"
      aria-label={label}
      data-slot="color-swatch"
      data-shape={shape}
      data-size={size}
      className={`relative inline-block shrink-0 overflow-hidden border border-[var(--border-strong)] ${shapeClass} ${sizeClass} ${className}`.trim()}
      style={{
        '--color-swatch-current': color,
        backgroundImage:
          'linear-gradient(45deg, var(--sunken) 25%, transparent 25%), linear-gradient(-45deg, var(--sunken) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--sunken) 75%), linear-gradient(-45deg, transparent 75%, var(--sunken) 75%)',
        backgroundSize: '8px 8px',
        backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0',
        ...style,
      }}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundColor: color }}
      />
    </span>
  );
}

HeroUiColorSwatch.displayName = 'HeroUI.ColorSwatch';

export default HeroUiColorSwatch;
