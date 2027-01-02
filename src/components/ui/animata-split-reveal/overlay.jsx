"use client";
const cn = (...c) => c.flat(Infinity).filter(Boolean).join(" ");
import { useSplitReveal } from "./context";
function SplitRevealOverlay({
  className,
  children,
  style,
  ...props
}) {
  const { phase, zIndex, revealDuration, progressFadeMs, isActive } = useSplitReveal();
  if (!isActive) {
    return null;
  }
  return <div
    className={cn(
      "fixed inset-0 overscroll-none touch-none",
      phase === "loading" ? "pointer-events-auto" : "pointer-events-none",
      className
    )}
    style={{
      ...style,
      zIndex,
      "--split-reveal-duration": `${revealDuration}s`,
      "--split-reveal-progress-fade": `${progressFadeMs}ms`
    }}
    data-phase={phase}
    aria-busy={phase === "loading"}
    aria-live="polite"
    data-split-reveal-overlay=""
    {...props}
  >
      {children}
    </div>;
}
export {
  SplitRevealOverlay
};
