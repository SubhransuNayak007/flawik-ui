import React from 'react';

/**
 * CultHaloInput — monochrome text input with soft blue halo focus ring.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloInput({
  value,
  onChange,
  placeholder = 'Enter cat name…',
  type = 'text',
  className = '',
  ...rest
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`h-10 w-full max-w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--component-accent,#007AFF)_8%,transparent)] focus:border-[var(--component-accent,#007AFF)] focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--component-accent,#007AFF)_20%,transparent)] focus:outline-none ${className}`}
      {...rest}
    />
  );
}
