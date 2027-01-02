import React, { createContext, useContext, useMemo } from "react";

const ProgressBarContext = createContext({
  percentage: 0,
  valueText: "0%",
  isIndeterminate: false,
  color: "accent",
  size: "md",
});

function ProgressBarRoot({
  children,
  className = "",
  value = 0,
  minValue = 0,
  maxValue = 100,
  valueLabel,
  isIndeterminate = false,
  color = "accent",
  size = "md",
  "aria-label": ariaLabel = "Progress",
  ...props
}) {
  const clamped = Math.min(Math.max(value, minValue), maxValue);
  const range = maxValue - minValue || 1;
  const percentage = isIndeterminate ? 0 : ((clamped - minValue) / range) * 100;
  const valueText = isIndeterminate
    ? undefined
    : valueLabel ?? `${Math.round(percentage)}%`;

  const contextValue = useMemo(
    () => ({ percentage, valueText, isIndeterminate, color, size }),
    [percentage, valueText, isIndeterminate, color, size]
  );

  return (
    <ProgressBarContext.Provider value={contextValue}>
      <div
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuemin={isIndeterminate ? undefined : minValue}
        aria-valuemax={isIndeterminate ? undefined : maxValue}
        aria-valuenow={isIndeterminate ? undefined : clamped}
        aria-valuetext={valueText}
        data-slot="progress-bar"
        data-color={color}
        data-size={size}
        data-indeterminate={isIndeterminate ? "true" : undefined}
        className={`flex w-full flex-col gap-2 ${className}`.trim()}
        {...props}
      >
        {typeof children === "function"
          ? children({ percentage, valueText, isIndeterminate })
          : children}
      </div>
    </ProgressBarContext.Provider>
  );
}

function ProgressBarOutput({ children, className = "", ...props }) {
  const { valueText } = useContext(ProgressBarContext);

  return (
    <span
      data-slot="progress-bar-output"
      className={`text-sm font-semibold text-[var(--text-primary)] tabular-nums ${className}`.trim()}
      {...props}
    >
      {children ?? valueText}
    </span>
  );
}

function ProgressBarTrack({ children, className = "", ...props }) {
  const { size } = useContext(ProgressBarContext);
  const heightClass = size === "sm" ? "h-1.5" : size === "lg" ? "h-3" : "h-2";

  return (
    <div
      data-slot="progress-bar-track"
      className={`relative w-full overflow-hidden rounded-full bg-[var(--sunken)] ${heightClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ProgressBarFill({ className = "", style, ...props }) {
  const { percentage, isIndeterminate, color } = useContext(ProgressBarContext);
  const fillClass =
    color === "default"
      ? "bg-[var(--text-primary)]"
      : "bg-[var(--component-accent-fill,#0071EB)]";

  return (
    <div
      data-slot="progress-bar-fill"
      className={`h-full w-full origin-left rounded-full transition-transform duration-200 ${fillClass} ${
        isIndeterminate ? "animate-pulse scale-x-50" : ""
      } ${className}`.trim()}
      style={
        isIndeterminate
          ? style
          : {
              ...style,
              transform: `scaleX(${Math.max(0, Math.min(1, percentage / 100))})`,
            }
      }
      {...props}
    />
  );
}

export const HeroUiProgressBar = Object.assign(ProgressBarRoot, {
  Output: ProgressBarOutput,
  Track: ProgressBarTrack,
  Fill: ProgressBarFill,
});

export default HeroUiProgressBar;
