import React, { useId, useState } from 'react';

/**
 * CossSlider — accessible range slider with label, tabular value readout, and GPU scaleX indicator.
 * Adapted from cosscom/ui (MIT).
 */
export function SliderValue({ className = '', children, ...props }) {
  return (
    <span
      data-slot="slider-value"
      className={`text-[13px] font-semibold tabular-nums text-[var(--text-secondary)] ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}

export default function CossSlider({
  label = 'Purr volume',
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 62,
  unit = '%',
  disabled = false,
  onValueChange,
}) {
  const [value, setValue] = useState(defaultValue);
  const id = useId();
  const ratio = max > min ? (value - min) / (max - min) : 0;

  const handleChange = (event) => {
    const next = Number(event.target.value);
    setValue(next);
    onValueChange?.(next);
  };

  return (
    <div
      data-slot="slider"
      data-disabled={disabled || undefined}
      className={`flex w-full max-w-[300px] flex-col gap-2.5 ${disabled ? 'opacity-50' : ''}`}
    >
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="text-[13px] font-semibold text-[var(--text-primary)]"
        >
          {label}
        </label>
        <SliderValue>
          {value}
          {unit}
        </SliderValue>
      </div>
      <div className="relative flex h-5 w-full items-center" data-slot="slider-control">
        <div
          data-slot="slider-track"
          className="relative h-1.5 w-full overflow-hidden rounded-full bg-[var(--sunken)]"
        >
          <div
            data-slot="slider-indicator"
            className="h-full w-full origin-left rounded-full bg-[var(--component-accent,#007AFF)]"
            style={{ transform: `scaleX(${ratio})` }}
          />
        </div>
        <div
          aria-hidden="true"
          data-slot="slider-thumb"
          className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] shadow-xs"
          style={{ left: `${ratio * 100}%` }}
        />
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          onChange={handleChange}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed"
        />
      </div>
    </div>
  );
}
