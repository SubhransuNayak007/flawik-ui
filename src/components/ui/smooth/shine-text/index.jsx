import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import {
  DURATION_INSTANT,
  EASE_LINEAR,
  useLoopInView
} from "../../smooth-lib/animation";
function ShineText({
  children,
  className,
  duration = 2.5,
  repeatDelay = 0.6,
  baseColor = "var(--color-muted-foreground)",
  shineColor = "var(--color-foreground)"
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useLoopInView(ref);
  const playing = !reduce && inView;
  const start = "125%";
  return <span
    className={cn("relative inline-block max-w-full", className)}
    ref={ref}
    style={{ color: baseColor }}
  >
      {children}
      <motion.span
    animate={{ backgroundPositionX: playing ? [start, "-25%"] : start }}
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 select-none bg-clip-text text-transparent motion-reduce:hidden forced-colors:hidden"
    initial={false}
    style={{
      backgroundImage: `linear-gradient(112deg, transparent 37%, color-mix(in oklab, ${shineColor} 40%, transparent) 46%, ${shineColor} 50%, color-mix(in oklab, ${shineColor} 58%, transparent) 54%, transparent 64%)`,
      backgroundPositionX: start,
      backgroundSize: "285% 100%",
      WebkitTextFillColor: "transparent"
    }}
    transition={playing ? {
      duration,
      ease: EASE_LINEAR,
      repeat: Number.POSITIVE_INFINITY,
      repeatDelay
    } : DURATION_INSTANT}
  >
        {children}
      </motion.span>
    </span>;
}
export {
  ShineText as default
};
