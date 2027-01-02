import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function Slider({
  className,
  value: valueProp,
  defaultValue = [50],
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  onValueChange,
  "aria-label": ariaLabel = "Slider",
  ...props
}) {
  const toArray = (v) => (Array.isArray(v) ? v : [v]);
  const [uncontrolled, setUncontrolled] = React.useState(() => toArray(defaultValue));
  const values = valueProp !== undefined ? toArray(valueProp) : uncontrolled;
  const current = values[0] ?? min;
  const percent = max > min ? ((current - min) / (max - min)) * 100 : 0;

  const update = (nextNum) => {
    const clamped = Math.min(max, Math.max(min, nextNum));
    const nextArr = [clamped];
    if (valueProp === undefined) setUncontrolled(nextArr);
    onValueChange?.(nextArr);
  };

  return (
    <div
      data-slot="slider"
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "relative flex w-full touch-none items-center select-none",
        disabled && "opacity-50",
        className
      )}
      {...props}
    >
      <div
        data-slot="slider-track"
        className="relative h-1.5 w-full overflow-hidden rounded-full bg-[var(--sunken,#F5F5F5)] border border-[var(--border,#E5E5E5)]"
      >
        <div
          data-slot="slider-range"
          className="absolute inset-y-0 left-0 bg-[var(--component-accent-fill,#0071EB)]"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div
        data-slot="slider-thumb"
        aria-hidden="true"
        style={{ left: `${percent}%` }}
        className="pointer-events-none absolute size-4 -translate-x-1/2 rounded-full border-2 border-[var(--component-accent,#007AFF)] bg-[var(--surface,#FFFFFF)] shadow-xs"
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => update(Number(e.target.value))}
        className="absolute inset-0 h-6 w-full cursor-pointer opacity-0 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed"
      />
    </div>
  );
}

export default Slider;
