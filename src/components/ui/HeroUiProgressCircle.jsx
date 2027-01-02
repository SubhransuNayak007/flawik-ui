import React, { createContext, useContext, useMemo } from "react";

const STROKE_WIDTH = 4;
const CENTER = 18;
const RADIUS = CENTER - STROKE_WIDTH / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const ProgressCircleContext = createContext({
  percentage: 0,
  isIndeterminate: false,
  color: "accent",
  size: "md",
});

function ProgressCircleRoot({
  children,
  className = "",
  value = 0,
  minValue = 0,
  maxValue = 100,
  isIndeterminate = false,
  color = "accent",
  size = "md",
  "aria-label": ariaLabel = "Progress",
  ...props
}) {
  const clamped = Math.min(Math.max(value, minValue), maxValue);
  const range = maxValue - minValue || 1;
  const percentage = isIndeterminate ? 0 : ((clamped - minValue) / range) * 100;

  const contextValue = useMemo(
    () => ({ percentage, isIndeterminate, color, size }),
    [percentage, isIndeterminate, color, size]
  );

  return (
    <ProgressCircleContext.Provider value={contextValue}>
      <div
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuemin={isIndeterminate ? undefined : minValue}
        aria-valuemax={isIndeterminate ? undefined : maxValue}
        aria-valuenow={isIndeterminate ? undefined : clamped}
        data-slot="progress-circle"
        data-color={color}
        data-size={size}
        data-indeterminate={isIndeterminate ? "true" : undefined}
        className={`inline-flex items-center justify-center ${className}`.trim()}
        {...props}
      >
        {typeof children === "function"
          ? children({ percentage, isIndeterminate })
          : children}
      </div>
    </ProgressCircleContext.Provider>
  );
}

function ProgressCircleTrack({ children, className = "", ...props }) {
  const { size, isIndeterminate } = useContext(ProgressCircleContext);
  const sizeClass =
    size === "sm" ? "h-6 w-6" : size === "lg" ? "h-12 w-12" : "h-9 w-9";

  return (
    <svg
      data-slot="progress-circle-track"
      fill="none"
      viewBox={`0 0 ${CENTER * 2} ${CENTER * 2}`}
      className={`${sizeClass} ${isIndeterminate ? "animate-spin" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </svg>
  );
}

function ProgressCircleTrackCircle({ className = "", ...props }) {
  return (
    <circle
      data-slot="progress-circle-track-circle"
      cx={CENTER}
      cy={CENTER}
      r={RADIUS}
      strokeWidth={STROKE_WIDTH}
      className={`stroke-[var(--sunken)] ${className}`.trim()}
      {...props}
    />
  );
}

function ProgressCircleFillCircle({ className = "", ...props }) {
  const { percentage, isIndeterminate, color } = useContext(ProgressCircleContext);
  const strokeDashoffset = CIRCUMFERENCE - (percentage / 100) * CIRCUMFERENCE;
  const strokeClass =
    color === "default"
      ? "stroke-[var(--text-primary)]"
      : "stroke-[var(--component-accent,#007AFF)]";

  return (
    <circle
      data-slot="progress-circle-fill-circle"
      cx={CENTER}
      cy={CENTER}
      r={RADIUS}
      strokeDasharray={CIRCUMFERENCE}
      strokeDashoffset={isIndeterminate ? CIRCUMFERENCE * 0.75 : strokeDashoffset}
      strokeLinecap="round"
      strokeWidth={STROKE_WIDTH}
      transform={`rotate(-90 ${CENTER} ${CENTER})`}
      className={`${strokeClass} transition-[stroke-dashoffset] duration-200 ${className}`.trim()}
      {...props}
    />
  );
}

export const HeroUiProgressCircle = Object.assign(ProgressCircleRoot, {
  Track: ProgressCircleTrack,
  TrackCircle: ProgressCircleTrackCircle,
  FillCircle: ProgressCircleFillCircle,
});

export default HeroUiProgressCircle;
