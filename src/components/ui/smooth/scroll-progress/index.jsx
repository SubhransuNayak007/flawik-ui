import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import { useState } from "react";
const SPRING_CONFIG = { damping: 30, mass: 0.4, stiffness: 220 };
const SEGMENT_SPRING = { bounce: 0.1, duration: 0.25 };
const DEFAULT_RING_SIZE_PX = 56;
const DEFAULT_SEGMENTS = 8;
const SEGMENT_WIDTH_PX = 18;
const PERCENT_MULTIPLIER = 100;
const MIN_PERCENT = 0;
const MAX_PERCENT = 100;
const DEFAULT_THICKNESS = 4;
const TRACK_MIN_THICKNESS = 2;
const LEADING_EDGE_STOP = "2.25rem";
const RING_LABEL_SIZE_RATIO = 0.28;
const NUMERAL_OPTICAL_LIFT = "-0.028em";
const POSITION_CLASSES = {
  bottom: "sticky inset-x-0 bottom-0 z-40",
  "fixed-corner": "sticky inset-x-0 bottom-4 z-40 flex justify-end pr-4",
  inline: "relative",
  top: "sticky inset-x-0 top-0 z-40"
};
const clampPercent = (value) => Math.min(MAX_PERCENT, Math.max(MIN_PERCENT, value));
const clampUnit = (value) => Math.min(1, Math.max(0, value));
const PercentFigure = ({
  percent,
  digitColor,
  className,
  style
}) => <span
  className={cn(
    "inline-flex items-baseline font-semibold leading-none tracking-tight",
    className
  )}
  style={style}
>
    <span
  className="tabular-nums"
  style={digitColor ? { color: digitColor } : void 0}
>
      {percent}
    </span>
    <span className="ml-[0.06em] font-medium text-[0.56em] text-muted-foreground leading-none">
      %
    </span>
  </span>;
const SegmentDash = ({
  value,
  index,
  segments,
  thickness,
  color
}) => {
  const shouldReduceMotion = useReducedMotion();
  const fill = useTransform(
    value,
    (progress) => clampUnit(progress * segments - index)
  );
  const springFill = useSpring(fill, SEGMENT_SPRING);
  return <span
    className="relative block shrink-0 overflow-hidden rounded-full bg-foreground/12"
    style={{ height: thickness, width: SEGMENT_WIDTH_PX }}
  >
      <motion.span
    className="absolute inset-0 origin-left rounded-full"
    style={{
      backgroundColor: color,
      scaleX: shouldReduceMotion ? fill : springFill
    }}
  />
    </span>;
};
function ScrollProgress({
  variant = "bar",
  position = "top",
  container,
  thickness = DEFAULT_THICKNESS,
  color = "var(--color-brand)",
  showLabel = false,
  segments = DEFAULT_SEGMENTS,
  size = DEFAULT_RING_SIZE_PX,
  smooth = true,
  className
}) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ container });
  const springValue = useSpring(scrollYProgress, SPRING_CONFIG);
  const value = shouldReduceMotion || !smooth ? scrollYProgress : springValue;
  const [percent, setPercent] = useState(0);
  useMotionValueEvent(value, "change", (latest) => {
    setPercent(Math.round(clampPercent(latest * PERCENT_MULTIPLIER)));
  });
  const [actualPercent, setActualPercent] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setActualPercent(Math.round(clampPercent(latest * PERCENT_MULTIPLIER)));
  });
  const fillX = useTransform(
    value,
    (latest) => `${-PERCENT_MULTIPLIER * (1 - clampUnit(latest))}%`
  );
  const ariaProps = {
    "aria-label": "Reading progress",
    "aria-valuemax": MAX_PERCENT,
    "aria-valuemin": MIN_PERCENT,
    "aria-valuenow": actualPercent,
    role: "progressbar"
  };
  if (variant === "bar") {
    return <div
      {...ariaProps}
      className={cn(POSITION_CLASSES[position], "w-full", className)}
    >
        <div
      className="w-full overflow-hidden rounded-full bg-foreground/12"
      style={{ height: Math.max(thickness, TRACK_MIN_THICKNESS) }}
    >
          <motion.div
      className="h-full w-full rounded-full"
      style={{
        backgroundImage: `linear-gradient(90deg, ${color} 0%, ${color} calc(100% - ${LEADING_EDGE_STOP}), color-mix(in oklab, ${color} 40%, white) 100%)`,
        x: fillX
      }}
    />
        </div>
        {showLabel ? <span className="sr-only">{`${actualPercent}% read`}</span> : null}
      </div>;
  }
  if (variant === "ring") {
    const ringRadius = (size - thickness) / 2;
    return <div
      {...ariaProps}
      className={cn(
        POSITION_CLASSES[position],
        "inline-flex shrink-0 items-center justify-center",
        className
      )}
    >
        <svg
      aria-hidden="true"
      className="-rotate-90"
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      width={size}
    >
          <circle
      className="text-foreground/12"
      cx={size / 2}
      cy={size / 2}
      fill="none"
      r={ringRadius}
      stroke="currentColor"
      strokeWidth={thickness}
    />
          <motion.circle
      cx={size / 2}
      cy={size / 2}
      fill="none"
      pathLength={1}
      r={ringRadius}
      stroke={color}
      strokeLinecap="round"
      strokeWidth={thickness}
      style={{ pathLength: value }}
    />
        </svg>
        {showLabel ? (
      // The figure block is centred as one unit inside the ring, then
      // lifted by the optical correction — geometric centring alone leaves
      // a descender-less numeral sitting low.
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <PercentFigure
        className="text-foreground"
        percent={percent}
        style={{
          // `em` here resolves against the figure's own size, so the
          // correction scales with the ring.
          fontSize: size * RING_LABEL_SIZE_RATIO,
          transform: `translateY(${NUMERAL_OPTICAL_LIFT})`
        }}
      />
          </span>
    ) : null}
      </div>;
  }
  if (variant === "number") {
    return <div
      {...ariaProps}
      className={cn(
        POSITION_CLASSES[position],
        // Size lives on the root so a consumer's `text-*` class wins over it
        // and scales the figures with it.
        "inline-flex shrink-0 items-baseline text-4xl leading-none",
        className
      )}
    >
        <PercentFigure digitColor={color} percent={percent} />
        {showLabel ? (
      // Sits further from the figure than the `%` does, so the unit reads
      // as part of the number and the word reads as a separate label.
      <span className="ml-[0.9em] font-medium text-[0.3em] text-muted-foreground uppercase leading-none tracking-[0.08em]">
            read
          </span>
    ) : null}
      </div>;
  }
  return <div
    {...ariaProps}
    className={cn(
      POSITION_CLASSES[position],
      "flex items-center gap-1.5",
      className
    )}
  >
      {Array.from({ length: segments }, (_, slot) => slot).map((slot) => <SegmentDash
    color={color}
    index={slot}
    key={`scroll-progress-segment-${slot}`}
    segments={segments}
    thickness={thickness}
    value={value}
  />)}
      {showLabel ? (
    // Fixed measure + tabular figures: the row must not shuffle sideways
    // every time the count gains a digit.
    <span className="ml-2 w-[3.25ch] text-right font-medium text-muted-foreground text-xs tabular-nums">
          {percent}%
        </span>
  ) : null}
    </div>;
}
export {
  ScrollProgress as default
};
