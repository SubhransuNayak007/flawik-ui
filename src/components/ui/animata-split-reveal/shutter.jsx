"use client";
const cn = (...c) => c.flat(Infinity).filter(Boolean).join(" ");
import { useSplitReveal } from "./context";
function SplitRevealShutter({
  side,
  className,
  style,
  ...props
}) {
  const { backgroundColor } = useSplitReveal();
  return <div
    className={cn(
      "absolute inset-x-0 h-1/2 will-change-transform",
      side === "top" ? "top-0" : "bottom-0",
      className
    )}
    style={{ backgroundColor, ...style }}
    data-split-reveal-shutter={side}
    {...props}
  />;
}
export {
  SplitRevealShutter
};
