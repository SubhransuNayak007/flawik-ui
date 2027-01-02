import React, { createContext, useContext, useId, useMemo, useState } from "react";

const SliderContext = createContext({
  value: 50,
  minValue: 0,
  maxValue: 100,
  step: 1,
  isDisabled: false,
  inputId: undefined,
  setValue: () => {},
});

function SliderRoot({
  children,
  value: controlledValue,
  defaultValue = 50,
  minValue = 0,
  maxValue = 100,
  step = 1,
  onChange,
  isDisabled = false,
  className = "",
  ...props
}) {
  const inputId = useId();
  const [innerValue, setInnerValue] = useState(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : innerValue;

  const setValue = (next) => {
    const clamped = Math.min(maxValue, Math.max(minValue, Number(next)));
    if (controlledValue === undefined) setInnerValue(clamped);
    onChange?.(clamped);
  };

  const ctx = useMemo(
    () => ({ value, minValue, maxValue, step, isDisabled, inputId, setValue }),
    [value, minValue, maxValue, step, isDisabled, inputId],
  );

  return (
    <SliderContext.Provider value={ctx}>
      <div
        data-slot="slider"
        data-disabled={isDisabled || undefined}
        className={`flex w-full flex-col gap-2 ${isDisabled ? "opacity-50" : ""} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </SliderContext.Provider>
  );
}

function SliderOutput({ children, className = "", ...props }) {
  const { value, inputId } = useContext(SliderContext);
  return (
    <output
      htmlFor={inputId}
      data-slot="slider-output"
      className={`text-xs font-semibold tabular-nums text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children ?? value}
    </output>
  );
}

function SliderTrack({ children, className = "", ...props }) {
  const { value, minValue, maxValue, step, isDisabled, inputId, setValue } =
    useContext(SliderContext);
  const percent = maxValue === minValue ? 0 : ((value - minValue) / (maxValue - minValue)) * 100;

  return (
    <div
      data-slot="slider-track"
      className={`relative flex h-6 w-full items-center ${className}`.trim()}
      {...props}
    >
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[var(--sunken)]">
        <div
          data-slot="slider-fill"
          className="absolute left-0 top-0 h-full rounded-full bg-[var(--component-accent-fill,#0071EB)]"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div
        data-slot="slider-thumb"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--component-accent-fill,#0071EB)] bg-[var(--bg)] shadow-sm"
        style={{ left: `${percent}%` }}
      />
      <input
        id={inputId}
        type="range"
        min={minValue}
        max={maxValue}
        step={step}
        value={value}
        disabled={isDisabled}
        onChange={(e) => setValue(e.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed"
      />
      {children}
    </div>
  );
}

export const HeroUiSlider = Object.assign(SliderRoot, {
  Output: SliderOutput,
  Track: SliderTrack,
});

export default HeroUiSlider;
