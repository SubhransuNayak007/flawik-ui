"use client";
import {
  chartColorVar
} from "../chart";
import { polarToCartesian } from "../polar-chart";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import * as React from "react";
import {
  useRadialChart,
  withRadialPart
} from "./radial-context";
function RadialScrubberImpl({
  variant = "solid",
  dashArray = "4 4",
  showDot,
  color = "foreground",
  lineOpacity = 0.7,
  strokeWidth = 1.5,
  dotRadius,
  rest,
  spring,
  className
}) {
  const chart = useRadialChart();
  const { setCrosshairSpring } = chart;
  const stiffness = spring?.stiffness;
  const damping = spring?.damping;
  const mass = spring?.mass;
  const reducedMotion = useReducedMotion() === true;
  React.useEffect(() => {
    if (reducedMotion) {
      return;
    }
    if (stiffness !== void 0 || damping !== void 0 || mass !== void 0) {
      setCrosshairSpring({
        damping: damping ?? 42,
        mass,
        stiffness: stiffness ?? 420
      });
    }
  }, [setCrosshairSpring, stiffness, damping, mass, reducedMotion]);
  const from = chart.centerRadius;
  const to = Math.min(chart.layout.scrubberOuter, chart.layout.bandOuter) * chart.radius;
  const angle = chart.crosshairAngle;
  const x1 = useTransform(angle, (a) => polarToCartesian(a, from).x);
  const y1 = useTransform(angle, (a) => polarToCartesian(a, from).y);
  const x2 = useTransform(angle, (a) => polarToCartesian(a, to).x);
  const y2 = useTransform(angle, (a) => polarToCartesian(a, to).y);
  const resting = rest ?? (chart.trackNow ? "now" : "hidden");
  const visible = chart.hoveredIndex !== null || resting === "now" && chart.nowIndex !== null;
  if (chart.orientation === "angular" || chart.binCount === 0 || !visible) {
    return null;
  }
  const paint = chartColorVar(color);
  const dot = showDot ?? variant !== "gradient";
  const r = dotRadius ?? Math.min(4.5, Math.max(2.5, chart.radius * 0.012));
  const gradientId = `${chart.chartId}-scrubber`;
  return <g
    data-slot="radial-scrubber"
    data-mark="scrubber"
    className={className}
    pointerEvents="none"
  >
      {variant === "gradient" && <defs>
          <motion.linearGradient
    id={gradientId}
    gradientUnits="userSpaceOnUse"
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
  >
            <stop offset="0" stopColor={paint} stopOpacity={0} />
            <stop offset="1" stopColor={paint} stopOpacity={1} />
          </motion.linearGradient>
        </defs>}
      <motion.line
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
    stroke={variant === "gradient" ? `url(#${gradientId})` : paint}
    strokeOpacity={lineOpacity}
    strokeWidth={strokeWidth}
    strokeDasharray={variant === "dashed" ? dashArray : void 0}
    strokeLinecap={variant === "dashed" ? "butt" : "round"}
  />
      {dot ? <motion.circle cx={x2} cy={y2} r={r} fill={paint} /> : null}
    </g>;
}
const RadialScrubber = withRadialPart(RadialScrubberImpl, "svg");
export {
  RadialScrubber
};
