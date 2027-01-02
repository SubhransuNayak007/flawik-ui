import React, { createContext, useContext, useMemo } from "react";

const MeterContext = createContext({
  percentage: 0,
  valueText: "0%",
  color: "accent",
  size: "md",
});

function MeterRoot({
  children,
  className = "",
  value = 0,
  minValue = 0,
  maxValue = 100,
  valueLabel,
  color = "accent",
  size = "md",
  "aria-label": ariaLabel = "Meter",
  ...props
}) {
  const clamped = Math.min(Math.max(value, minValue), maxValue);
  const range = maxValue - minValue || 1;
  const percentage = ((clamped - minValue) / range) * 100;
  const valueText = valueLabel ?? `${Math.round(percentage)}%`;

  const contextValue = useMemo(
    () => ({ percentage, valueText, color, size, value: clamped, minValue, maxValue }),
    [percentage, valueText, color, size, clamped, minValue, maxValue]
  );

  return (
    <MeterContext.Provider value={contextValue}>
      <div
        role="meter"
        aria-label={ariaLabel}
        aria-valuemin={minValue}
        aria-valuemax={maxValue}
        aria-valuenow={clamped}
        aria-valuetext={valueText}
        data-slot="meter"
        data-color={color}
        data-size={size}
        className={`flex w-full flex-col gap-2 ${className}`.trim()}
        {...props}
      >
        {typeof children === "function"
          ? children({ percentage, valueText })
          : children}
      </div>
    </MeterContext.Provider>
  );
}

function MeterOutput({ children, className = "", ...props }) {
  const { valueText } = useContext(MeterContext);

  return (
    <span
      data-slot="meter-output"
      className={`text-sm font-semibold text-[var(--text-primary)] tabular-nums ${className}`.trim()}
      {...props}
    >
      {children ?? valueText}
    </span>
  );
}

function MeterTrack({ children, className = "", ...props }) {
  const { size } = useContext(MeterContext);
  const heightClass = size === "sm" ? "h-1.5" : size === "lg" ? "h-3" : "h-2";

  return (
    <div
      data-slot="meter-track"
      className={`relative w-full overflow-hidden rounded-full bg-[var(--sunken)] ${heightClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function MeterFill({ className = "", style, ...props }) {
  const { percentage, color } = useContext(MeterContext);
  const fillClass =
    color === "default"
      ? "bg-[var(--text-primary)]"
      : "bg-[var(--component-accent-fill,#0071EB)]";

  return (
    <div
      data-slot="meter-fill"
      className={`h-full w-full origin-left rounded-full transition-transform duration-200 ${fillClass} ${className}`.trim()}
      style={{
        ...style,
        transform: `scaleX(${Math.max(0, Math.min(1, percentage / 100))})`,
      }}
      {...props}
    />
  );
}

export const HeroUiMeter = Object.assign(MeterRoot, {
  Output: MeterOutput,
  Track: MeterTrack,
  Fill: MeterFill,
});

export default HeroUiMeter;
