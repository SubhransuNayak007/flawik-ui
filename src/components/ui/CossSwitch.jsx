import React, { useId, useState } from 'react';

/**
 * CossSwitch — accessible binary toggle switch using GPU transform on the thumb.
 * Adapted from cosscom/ui (MIT).
 */
const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]';

export function Switch({
  checked = false,
  disabled = false,
  onCheckedChange,
  className = '',
  ...props
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      data-slot="switch"
      data-checked={checked || undefined}
      data-unchecked={!checked || undefined}
      onClick={() => onCheckedChange?.(!checked)}
      className={`inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-[background-color] duration-150 disabled:cursor-not-allowed disabled:opacity-45 motion-reduce:transition-none ${focusRing} ${
        checked ? 'bg-[var(--component-accent,#007AFF)]' : 'bg-[var(--border-strong)]'
      } ${className}`}
      {...props}
    >
      <span
        data-slot="switch-thumb"
        className={`pointer-events-none block h-4 w-4 rounded-full bg-[var(--surface)] shadow-xs transition-transform duration-150 motion-reduce:transition-none ${
          checked ? 'translate-x-4' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

export default function CossSwitch({
  label = 'Library night mode',
  description = 'Keep shelf lamps dim while cats nap.',
  defaultChecked = true,
  disabled = false,
  onCheckedChange,
}) {
  const [checked, setChecked] = useState(defaultChecked);
  const id = useId();
  const descId = useId();

  const toggle = (next) => {
    setChecked(next);
    onCheckedChange?.(next);
  };

  return (
    <div className="flex w-full max-w-[300px] items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
      <div className="flex flex-col gap-0.5">
        <label
          htmlFor={id}
          className="cursor-pointer text-[13px] font-semibold text-[var(--text-primary)]"
        >
          {label}
        </label>
        {description && (
          <span id={descId} className="text-[12px] text-[var(--text-secondary)]">
            {description}
          </span>
        )}
      </div>
      <Switch
        id={id}
        aria-describedby={description ? descId : undefined}
        checked={checked}
        disabled={disabled}
        onCheckedChange={toggle}
      />
    </div>
  );
}
