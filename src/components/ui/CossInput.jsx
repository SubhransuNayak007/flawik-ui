import React, { useId, useState } from 'react';

const SIZE_CLASSES = {
  sm: 'h-7.5 px-2.5 text-[12px]',
  default: 'h-8.5 px-3 text-[13px]',
  lg: 'h-10 px-3.5 text-[14px]',
};

export function Input({ size = 'default', className = '', ...props }) {
  return (
    <span data-slot="input-control" data-size={size} className="inline-flex w-full">
      <input
        data-slot="input"
        className={`w-full min-w-0 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50 ${SIZE_CLASSES[size] ?? SIZE_CLASSES.default} ${className}`}
        {...props}
      />
    </span>
  );
}

/**
 * CossInput — text input in sm, default, and lg sizes with instant focus rings.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossInput() {
  const id = useId();
  const [value, setValue] = useState('');

  return (
    <div className="flex w-full max-w-[300px] flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-default`} className="text-[12px] font-semibold text-[var(--text-primary)]">
          Default input
        </label>
        <Input
          id={`${id}-default`}
          size="default"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search library components…"
        />
      </div>
      <Input size="sm" aria-label="Small input" placeholder="Small (sm)" />
      <Input size="lg" aria-label="Large input" placeholder="Large (lg)" />
    </div>
  );
}
