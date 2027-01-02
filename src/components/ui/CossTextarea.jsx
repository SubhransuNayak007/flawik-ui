import React, { useId, useState } from 'react';

/**
 * CossTextarea — accessible multi-line text input with size variants and optional character count.
 * Adapted from cosscom/ui (MIT).
 */
const SIZE_CLASSES = {
  sm: 'min-h-16 px-2.5 py-1.5 text-[12px]',
  default: 'min-h-20 px-3 py-2 text-[13px]',
  lg: 'min-h-28 px-3.5 py-2.5 text-[14px]',
};

export function Textarea({
  size = 'default',
  className = '',
  ...props
}) {
  return (
    <span
      data-slot="textarea-control"
      data-size={size}
      className="relative inline-grid w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-xs transition-[border-color] duration-150 focus-within:border-[var(--component-accent,#007AFF)] has-[:disabled]:opacity-50"
    >
      <textarea
        data-slot="textarea"
        className={`w-full resize-y rounded-[inherit] bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed ${SIZE_CLASSES[size] ?? SIZE_CLASSES.default} ${className}`}
        {...props}
      />
    </span>
  );
}

export default function CossTextarea({
  label = 'Cat behavior note',
  placeholder = 'Write a short note about today’s library visitors...',
  size = 'default',
  maxLength = 140,
  defaultValue = 'Miso discovered the warm spot behind the atlas shelf.',
}) {
  const [value, setValue] = useState(defaultValue);
  const id = useId();
  const countId = useId();

  return (
    <div className="flex w-full max-w-[320px] flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="text-[13px] font-semibold text-[var(--text-primary)]"
        >
          {label}
        </label>
        <span
          id={countId}
          className="text-[12px] tabular-nums text-[var(--text-subtle)]"
        >
          {value.length}/{maxLength}
        </span>
      </div>
      <Textarea
        id={id}
        size={size}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-describedby={countId}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}
