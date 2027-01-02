import React, { createContext, useContext, useMemo, useRef, useState } from "react";

const ColorSliderContext = createContext({
  value: 50,
  min: 0,
  max: 100,
  setValue: () => {},
  channel: "lightness",
  isDisabled: false,
});

function ColorSliderRoot({
  children,
  className = "",
  channel = "lightness",
  value: controlledValue,
  defaultValue = 65,
  min = 0,
  max = 100,
  onChange,
  isDisabled = false,
  ...props
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const setValue = (next) => {
    const clamped = Math.max(min, Math.min(max, next));
    if (controlledValue === undefined) setInternalValue(clamped);
    onChange?.(clamped);
  };

  const ctx = useMemo(
    () => ({ value, min, max, setValue, channel, isDisabled }),
    [value, min, max, channel, isDisabled]
  );

  return (
    <ColorSliderContext.Provider value={ctx}>
      <div
        data-slot="color-slider"
        data-channel={channel}
        className={`flex w-56 flex-col gap-1.5 ${isDisabled ? "opacity-50" : ""} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </ColorSliderContext.Provider>
  );
}

function ColorSliderOutput({ className = "", ...props }) {
  const { value, channel } = useContext(ColorSliderContext);
  return (
    <output
      data-slot="color-slider-output"
      className={`font-mono text-xs text-[var(--text-subtle)] ${className}`.trim()}
      {...props}
    >
      {Math.round(value)}
      {channel === "alpha" || channel === "lightness" || channel === "saturation" ? "%" : ""}
    </output>
  );
}

function ColorSliderTrack({ children, className = "", ...props }) {
  const { min, max, setValue, channel, isDisabled } = useContext(ColorSliderContext);
  const trackRef = useRef(null);

  const updateFromPointer = (e) => {
    if (isDisabled || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    setValue(min + ratio * (max - min));
  };

  const bgStyle =
    channel === "alpha"
      ? {
          backgroundImage:
            "linear-gradient(to right, rgba(0,122,255,0.05), var(--component-accent, #007AFF))",
        }
      : {
          backgroundImage:
            "linear-gradient(to right, var(--neutral-1000, #000000), var(--neutral-500, #737373), var(--neutral-0, #FFFFFF))",
        };

  return (
    <div
      ref={trackRef}
      data-slot="color-slider-track"
      onPointerDown={(e) => {
        if (isDisabled) return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        updateFromPointer(e);
      }}
      onPointerMove={(e) => {
        if (e.buttons !== 1) return;
        updateFromPointer(e);
      }}
      style={bgStyle}
      className={`relative h-5 w-full cursor-pointer select-none touch-none rounded-full border border-[var(--border)] ${isDisabled ? "cursor-not-allowed" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ColorSliderThumb({ className = "", ...props }) {
  const { value, min, max, setValue, isDisabled } = useContext(ColorSliderContext);
  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;

  return (
    <div
      role="slider"
      tabIndex={isDisabled ? -1 : 0}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={Math.round(value)}
      data-slot="color-slider-thumb"
      onKeyDown={(e) => {
        if (isDisabled) return;
        const step = e.shiftKey ? 10 : 1;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          setValue(value + step);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          setValue(value - step);
        }
      }}
      style={{
        left: `${pct}%`,
        transform: "translate(-50%, -50%)",
      }}
      className={`absolute top-1/2 h-5 w-5 rounded-full border-2 border-white bg-[var(--component-accent,#007AFF)] shadow-[var(--shadow-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    />
  );
}

export const HeroUiColorSlider = Object.assign(ColorSliderRoot, {
  Output: ColorSliderOutput,
  Track: ColorSliderTrack,
  Thumb: ColorSliderThumb,
});

export default HeroUiColorSlider;
