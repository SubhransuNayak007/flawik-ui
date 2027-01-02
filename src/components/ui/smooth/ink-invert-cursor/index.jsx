import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  motion,
  useReducedMotion,
  useTransform,
  useVelocity
} from "framer-motion";
import { usePointerPlane } from "../../smooth-lib/pointer-plane";
function InkInvertCursor({
  children,
  className,
  resting = false,
  ...props
}) {
  const { x, y, opacity, plane } = usePointerPlane(resting, useReducedMotion());
  const vx = useVelocity(x), vy = useVelocity(y);
  const stretch = useTransform(
    () => 1 + Math.min(0.6, Math.hypot(vx.get(), vy.get()) / 3400)
  );
  const direction = useTransform(
    () => Math.atan2(vy.get(), vx.get()) * 180 / Math.PI
  );
  return <div
    {...props}
    className={cn("relative isolate overflow-hidden", className)}
  >
      {children}
      <motion.div
    ref={plane}
    aria-hidden="true"
    style={{ opacity }}
    className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-difference"
  >
        <motion.div
    className="absolute top-1/2 left-1/2 -m-20 size-40 rounded-full bg-on-brand"
    style={{ rotate: direction, scaleX: stretch, x, y }}
  />
      </motion.div>
    </div>;
}
export {
  InkInvertCursor as default
};
