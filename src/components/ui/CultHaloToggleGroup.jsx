import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_ITEMS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

/**
 * CultHaloToggleGroup — halo-rimmed single or multi-select toggle button group.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloToggleGroup({
  items = DEFAULT_ITEMS,
  defaultValue = 'week',
  onChange,
  className = '',
}) {
  const [val, setVal] = useState(defaultValue);
  const reduced = useReducedMotion();

  const pick = (v) => {
    setVal(v);
    if (onChange) onChange(v);
  };

  return (
    <div
      role="group"
      aria-label="Time range"
      className={`inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1 shadow-[0_0_0_3px_color-mix(in_srgb,var(--component-accent,#007AFF)_10%,transparent)] ${className}`}
    >
      {items.map((item) => {
        const active = val === item.value;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={active}
            onClick={() => pick(item.value)}
            className={`relative rounded-lg px-3.5 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              active
                ? 'text-[var(--component-accent,#007AFF)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {active && (
              <motion.span
                layoutId="cult-halo-toggle-pill"
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 480, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-[var(--surface)] shadow-xs"
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
