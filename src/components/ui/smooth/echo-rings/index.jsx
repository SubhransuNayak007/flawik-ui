import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  motion,
  useReducedMotion,
  useSpring
} from "framer-motion";
import { usePointerPlane } from "../../smooth-lib/pointer-plane";
const rings = [0, 1, 2, 3, 4, 5, 6, 7];
function Ring({
  k,
  x,
  y
}) {
  const spring = { bounce: 0.06, duration: 0.12 + k * 0.044 };
  const dx = useSpring(x, spring), dy = useSpring(y, spring);
  const size = 18 + k * 19;
  return <motion.div
    className="-translate-1/2 absolute top-1/2 left-1/2 rounded-full border-2 border-on-brand"
    style={{
      height: size,
      opacity: 1 - k * 0.095,
      width: size,
      x: dx,
      y: dy
    }}
  />;
}
function EchoRings({
  children,
  className,
  resting = false,
  ...props
}) {
  const { x, y, opacity, plane } = usePointerPlane(resting, useReducedMotion());
  return <div
    {...props}
    className={cn("relative isolate overflow-hidden", className)}
  >
      {children}
      <motion.div
    ref={plane}
    aria-hidden="true"
    style={{ opacity }}
    className="pointer-events-none absolute inset-0 overflow-hidden"
  >
        {rings.map((k) => <Ring key={k} k={k} x={x} y={y} />)}
      </motion.div>
    </div>;
}
export {
  EchoRings as default
};
