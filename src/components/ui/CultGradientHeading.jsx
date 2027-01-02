import React from 'react';

const VARIANT_CLASSES = {
  default: 'from-[var(--text-primary)] to-[var(--text-secondary)]',
  accent: 'from-[var(--component-accent,#007AFF)] to-[var(--text-primary)]',
  subtle: 'from-[var(--text-secondary)] to-[var(--text-subtle)]',
};

const SIZE_CLASSES = {
  sm: 'text-xl sm:text-2xl',
  md: 'text-2xl sm:text-3xl',
  lg: 'text-3xl sm:text-4xl',
  xl: 'text-4xl sm:text-5xl',
};

/**
 * CultGradientHeading — display heading with crisp monochrome or blue-accent vertical gradient fill.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultGradientHeading({
  children = 'Feline Archive',
  variant = 'default',
  size = 'lg',
  className = '',
  as: Tag = 'h3',
}) {
  return (
    <Tag className={`font-semibold tracking-tight ${SIZE_CLASSES[size] || SIZE_CLASSES.lg} ${className}`}>
      <span
        className={`bg-gradient-to-t bg-clip-text text-transparent ${
          VARIANT_CLASSES[variant] || VARIANT_CLASSES.default
        }`}
      >
        {children}
      </span>
    </Tag>
  );
}
