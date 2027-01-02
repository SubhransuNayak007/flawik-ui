import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

/**
 * CultHaloSearch — halo-rimmed search field with instant clear button and focus glow.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloSearch({
  placeholder = 'Search cat archive…',
  value: controlled,
  onChange,
  onSubmit,
  className = '',
}) {
  const [internal, setInternal] = useState('');
  const val = controlled !== undefined ? controlled : internal;

  const update = (next) => {
    if (controlled === undefined) setInternal(next);
    if (onChange) onChange(next);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (onSubmit) onSubmit(val);
      }}
      className={`relative flex w-full max-w-[340px] items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 shadow-[0_0_0_3px_color-mix(in_srgb,var(--component-accent,#007AFF)_10%,transparent)] focus-within:border-[var(--component-accent,#007AFF)] focus-within:shadow-[0_0_0_4px_color-mix(in_srgb,var(--component-accent,#007AFF)_20%,transparent)] ${className}`}
    >
      <Search size={15} aria-hidden="true" className="mr-2 shrink-0 text-[var(--text-secondary)]" />
      <input
        type="search"
        value={val}
        onChange={(e) => update(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none"
      />
      {val && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => update('')}
          className="ml-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          <X size={12} aria-hidden="true" />
        </button>
      )}
    </form>
  );
}
