import React, { useState } from 'react';

/**
 * GlassInput — frosted liquid glass text field & textarea with optical focus
 * ring, floating helper label, and live character counter.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassInput({
  label = 'Cat name',
  placeholder = 'Miso',
  maxLength = 40,
  multiline = false,
  value,
  onChange,
  className = '',
}) {
  const [focused, setFocused] = useState(false);
  const len = String(value || '').length;

  const baseCls = `w-full rounded-2xl border px-4 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] backdrop-blur-xl outline-none transition-colors ${
    focused
      ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--component-accent,#007aff)_18%,transparent)]'
      : 'border-[var(--border-strong)] bg-[var(--surface)]/65 shadow-[inset_0_1px_4px_rgba(0,0,0,0.1)]'
  }`;

  return (
    <label className={`flex w-full flex-col gap-1.5 ${className}`}>
      <span className="flex items-center justify-between text-[12.5px]">
        <span className="font-semibold text-[var(--text-primary)]">{label}</span>
        {maxLength > 0 && (
          <span className="font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">
            {len}/{maxLength}
          </span>
        )}
      </span>
      {multiline ? (
        <textarea
          rows={3}
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange?.(e.target.value)}
          className={`${baseCls} resize-none py-3`}
        />
      ) : (
        <input
          type="text"
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange?.(e.target.value)}
          className={`${baseCls} h-11`}
        />
      )}
    </label>
  );
}
