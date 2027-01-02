import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { DURATION, DURATION_INSTANT, EASE_IN_OUT } from "../../smooth-lib/animation";
function SlideVault({
  className,
  pressed,
  defaultPressed = false,
  onPressedChange,
  onClick,
  type = "button",
  src,
  back,
  ...props
}) {
  const reduced = useReducedMotion();
  const [local, setLocal] = useState(defaultPressed);
  const active = pressed ?? local;
  const transition = reduced ? DURATION_INSTANT : { duration: DURATION.default, ease: EASE_IN_OUT };
  return <button
    {...props}
    type={type}
    aria-pressed={active}
    onClick={(event) => {
      onClick?.(event);
      if (event.defaultPrevented) {
        return;
      }
      setLocal(!active);
      onPressedChange?.(!active);
    }}
    className={cn(
      "focus-ring perspective-midrange relative isolate shrink-0 cursor-pointer select-none outline-none disabled:cursor-not-allowed disabled:opacity-50",
      "h-56 w-56",
      className
    )}
  >
      <span className="absolute inset-0 rotate-6 rounded-xl bg-card p-3 shadow-lg">
        <img alt="" src={back} className="size-full rounded-md object-cover" />
      </span>
      <motion.span
    className="absolute inset-0 origin-bottom-left rounded-xl bg-card p-3 shadow-xl"
    animate={{
      rotate: active ? -17 : -4,
      rotateY: active ? -68 : 0,
      x: active ? -18 : 0
    }}
    transition={transition}
  >
        <img alt="" src={src} className="size-full rounded-md object-cover" />
      </motion.span>
    </button>;
}
export {
  SlideVault as default
};
