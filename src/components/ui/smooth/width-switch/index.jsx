import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { DURATION_INSTANT, SPRING_SNAPPY } from "../../smooth-lib/animation";
function WidthSwitch({
  className,
  children,
  sizes = [260, 380, 520],
  ...props
}) {
  const reduced = useReducedMotion(), [value, set] = useState(1);
  return <div
    {...props}
    className={cn(
      "flex w-full max-w-2xl flex-col items-center gap-5",
      className
    )}
  >
      <div className="flex max-w-full flex-wrap justify-center rounded-full bg-muted p-1">
        {sizes.map((size, i) => <button
    type="button"
    className="focus-ring state-transition h-10 rounded-full px-3 text-muted-foreground text-sm tabular-nums outline-none aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm"
    key={size}
    aria-pressed={i === Math.min(value, sizes.length - 1)}
    onClick={() => set(i)}
  >
            {size}px
          </button>)}
      </div>
      <motion.div
    className="@container w-full"
    layout={!reduced}
    transition={reduced ? DURATION_INSTANT : SPRING_SNAPPY}
    style={{ maxWidth: sizes[Math.min(value, sizes.length - 1)] }}
  >
        {children}
      </motion.div>
    </div>;
}
export {
  WidthSwitch as default
};
