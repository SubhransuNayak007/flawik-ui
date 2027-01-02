import React, { useId, useState } from 'react';

const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothFloatInput — floating-label text input that transitions its label
 * cleanly from placeholder position to top border on focus or value.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFloatInput({
  value,
  defaultValue = '',
  onChange,
  label,
  placeholder,
  className = '',
  inputClassName = '',
  labelClassName = '',
  icon,
  id,
  type = 'text',
  ...inputProps
}) {
  const generated = useId();
  const fieldId = id ?? generated;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);

  return (
    <div className={cn('relative flex w-full items-center', className)}>
      <input
        {...inputProps}
        className={cn(
          'peer h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text-primary)] transition-colors duration-150 placeholder:text-transparent focus:placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] disabled:cursor-not-allowed disabled:bg-[var(--sunken)] disabled:text-[var(--text-subtle)]',
          icon && 'pl-10',
          inputClassName,
        )}
        id={fieldId}
        onChange={(event) => {
          const next = event.currentTarget.value;
          setUncontrolled(next);
          onChange?.(next);
        }}
        placeholder={placeholder || ' '}
        type={type}
        value={value ?? uncontrolled}
      />
      {icon ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 grid size-4 -translate-y-1/2 place-items-center text-[var(--text-subtle)] peer-focus:text-[var(--text-primary)] [&>svg]:size-4"
        >
          {icon}
        </span>
      ) : null}
      <label
        className={cn(
          'pointer-events-none absolute top-0 max-w-[calc(100%-1.5rem)] origin-left -translate-y-1/2 truncate rounded-sm bg-[var(--surface)] px-1 text-xs text-[var(--text-secondary)] transition-[transform,color] duration-200 peer-placeholder-shown:translate-y-[14px] peer-placeholder-shown:scale-110 peer-focus:-translate-y-1/2 peer-focus:scale-100 peer-focus:text-[var(--component-accent,#007aff)] motion-reduce:transition-none',
          icon ? 'left-9 max-w-[calc(100%-3rem)]' : 'left-2.5',
          labelClassName,
        )}
        htmlFor={fieldId}
      >
        {label}
      </label>
    </div>
  );
}
