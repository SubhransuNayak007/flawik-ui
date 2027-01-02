import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import {
  EASE_OUT,
  LOOP_CLASS,
  LOOP_REPEAT_DELAY,
  loopTransition,
  useLoopInView
} from "../../smooth-lib/animation";
const BADGE_VARIANT = {
  default: "border-transparent bg-primary text-primary-foreground",
  destructive: "border-transparent bg-destructive text-destructive-fg",
  outline: "border-input bg-transparent text-foreground",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  success: "border-transparent bg-success/10 text-green-ink",
  warning: "border-transparent bg-warning/10 text-amber-ink"
};
const BADGE_SIZE = {
  control: "h-(--sui-control) gap-1.5 px-3 text-sm",
  md: "h-(--sui-badge) gap-1 px-2 text-xs",
  sm: "h-(--sui-badge-sm) gap-0.5 px-1.5 text-[10px]"
};
const DOT_SIZE = {
  lg: "size-3",
  md: "size-2.5",
  sm: "size-2"
};
const DOT_COLOR = {
  away: "bg-warning",
  busy: "bg-destructive",
  offline: "bg-smooth-600",
  online: "bg-success"
};
function badgeStyles(size = "md", variant = "default") {
  return cn(
    "inline-flex w-fit shrink-0 items-center justify-center whitespace-nowrap rounded-full border font-medium leading-none [&_svg]:pointer-events-none [&_svg]:size-3",
    BADGE_SIZE[size],
    BADGE_VARIANT[variant]
  );
}
function Badge({
  children,
  className,
  size = "md",
  variant = "default",
  ...props
}) {
  return <span
    className={cn(
      badgeStyles(size, variant),
      "ease transition-colors duration-200",
      className
    )}
    data-slot="badge"
    data-variant={variant}
    {...props}
  >
      {children}
    </span>;
}
const StatusDot = ({
  className,
  pulse = false,
  size = "md",
  status = "online"
}) => {
  const shouldReduceMotion = useReducedMotion();
  const hostRef = useRef(null);
  const inView = useLoopInView(hostRef);
  const showPulse = pulse && !shouldReduceMotion && status === "online" && inView;
  return <span
    aria-label={status}
    className={cn(
      "relative inline-flex shrink-0 rounded-full",
      DOT_SIZE[size],
      DOT_COLOR[status],
      className
    )}
    data-slot="status-dot"
    data-status={status}
    ref={hostRef}
    role="status"
  >
      {showPulse ? <motion.span
    animate={{ opacity: [0.55, 0], scale: [1, 1.85] }}
    aria-hidden
    className={cn(
      "absolute inset-0 rounded-full",
      DOT_COLOR[status],
      LOOP_CLASS
    )}
    transition={loopTransition(
      { duration: 1.4, ease: EASE_OUT },
      LOOP_REPEAT_DELAY.pulse
    )}
  /> : null}
    </span>;
};
export {
  StatusDot,
  badgeStyles,
  Badge as default
};
