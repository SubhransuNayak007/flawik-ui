import React from 'react';

const VARIANT_CLASSES = {
  primary: 'bg-[var(--surface)] border-[var(--border-strong)]',
  secondary: 'bg-[var(--sunken)] border-[var(--border)]',
};

export function HeroUiInput({
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}) {
  return (
    <input
      data-slot="input"
      data-variant={variant}
      className={`rounded-xl border px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-50 ${
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
      } ${fullWidth ? 'w-full' : 'w-64'} ${className}`.trim()}
      {...props}
    />
  );
}

HeroUiInput.displayName = 'HeroUI.Input';

export default HeroUiInput;
