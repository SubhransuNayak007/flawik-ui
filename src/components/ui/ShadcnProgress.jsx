import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function Progress({
  className,
  value = 0,
  max = 100,
  "aria-label": ariaLabel = "Progress",
  ...props
}) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(safeMax, Math.max(0, Number.isFinite(value) ? value : 0));
  const percent = (clamped / safeMax) * 100;

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={Math.round(clamped)}
      data-slot="progress"
      data-state={percent >= 100 ? "complete" : percent > 0 ? "loading" : "indeterminate"}
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-[var(--sunken,#F5F5F5)] border border-[var(--border,#E5E5E5)]",
        className
      )}
      {...props}
    >
      <div
        data-slot="progress-indicator"
        className="h-full w-full flex-1 bg-[var(--component-accent-fill,#0071EB)] transition-transform duration-300 ease-out"
        style={{ transform: `translateX(-${100 - percent}%)` }}
      />
    </div>
  );
}

export default Progress;
