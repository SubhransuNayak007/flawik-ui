import React, { useState } from 'react';

/**
 * GlassTextarea — auto-height feel frosted glass multiline text box with
 * focus ring and character readout.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassTextarea({ label = 'Notes', maxLength = 160, value, onChange, className = '' }) {
  const [focused, setFocused] = useState(false);
  const len = String(value || '').length;

  return (
    <label className={`flex w-full max-w-[380px] flex-col gap-1.5 ${className}`}>
      <span className="flex items-center justify-between text-[12.5px]">
        <span className="font-semibold text-[var(--text-primary)]">{label}</span>
        <span className="font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">{len}/{maxLength}</span>
      </span>
      <textarea
        rows={4}
        maxLength={maxLength}
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange?.(e.target.value)}
        className={`w-full resize-y rounded-[20px] border p-4 text-[13.5px] leading-[1.55] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] backdrop-blur-xl outline-none transition-colors ${
          focused
            ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--component-accent,#007aff)_18%,transparent)]'
            : 'border-[var(--border-strong)] bg-[var(--surface)]/70 shadow-[inset_0_1px_4px_rgba(0,0,0,0.1)]'
        }`}
      />
    </label>
  );
}
