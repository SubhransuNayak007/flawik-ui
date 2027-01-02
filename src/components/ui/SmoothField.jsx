import React, { useId } from 'react';

const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothField — accessible form field compound grouping label, control,
 * description, and validation error message.
 * Adapted from educlopez/smoothui (MIT).
 */
export function SmoothField({ className = '', children, ...props }) {
  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)} data-slot="field" {...props}>
      {children}
    </div>
  );
}

export function SmoothFieldLabel({ className = '', children, ...props }) {
  return (
    <label
      className={cn(
        'text-sm font-semibold leading-none text-[var(--text-primary)] peer-disabled:cursor-not-allowed peer-disabled:text-[var(--text-subtle)]',
        className,
      )}
      data-slot="field-label"
      {...props}
    >
      {children}
    </label>
  );
}

export function SmoothFieldDescription({ className = '', children, ...props }) {
  return (
    <p className={cn('text-xs text-[var(--text-secondary)]', className)} data-slot="field-description" {...props}>
      {children}
    </p>
  );
}

export function SmoothFieldError({ className = '', children, ...props }) {
  if (!children) return null;
  return (
    <p
      role="alert"
      className={cn('text-xs font-semibold text-[var(--component-accent,#007aff)]', className)}
      data-slot="field-error"
      {...props}
    >
      {children}
    </p>
  );
}

export function SmoothFieldControl({ className = '', invalid = false, ...props }) {
  const fallbackId = useId();
  return (
    <input
      id={props.id ?? fallbackId}
      aria-invalid={invalid || undefined}
      className={cn(
        'peer h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text-primary)] transition-colors duration-150 placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] disabled:cursor-not-allowed disabled:bg-[var(--sunken)] disabled:text-[var(--text-subtle)]',
        invalid && 'border-[var(--component-accent,#007aff)]',
        className,
      )}
      data-slot="field-control"
      {...props}
    />
  );
}

export default SmoothField;
