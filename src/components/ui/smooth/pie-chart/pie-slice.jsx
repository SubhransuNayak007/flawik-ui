import React from "react";
"use client";
import {
  ChartPattern,
  chartColorVar,
  chartPatternFill,
  PATTERN_PRESET_TINT,
  useChartId
} from "../chart";
import {
  hoverTransition,
  PolarDitherPattern,
  polarPoint,
  resolvePolarDither
} from "../polar-chart";
import { arc as d3Arc } from "d3-shape";
import { motion as m, useReducedMotion } from "framer-motion";
import { usePie } from "./pie-context";
function PieSlice({
  index,
  color,
  pattern,
  dither,
  fill: fillProp,
  animate = true,
  showGlow = false,
  hoverEffect = "translate",
  hoverOffset,
  className
}) {
  const pie = usePie();
  const reducedMotion = useReducedMotion() === true;
  const id = useChartId("pie-slice");
  const datum = pie.data[index];
  const target = pie.arcs[index];
  const drawnArc = pie.drawn[index];
  if (!(datum && target && drawnArc)) {
    return null;
  }
  const geometry = animate ? drawnArc : target;
  const role = color ?? pie.colorFor(index);
  const preset = pattern ?? datum.pattern;
  const offset = hoverOffset ?? pie.hoverOffset;
  const isActive = pie.activeIndex === index;
  const dimmed = pie.activeIndex !== null && !isActive;
  const outer = pie.radius + (isActive && hoverEffect === "grow" ? offset : 0);
  const path = d3Arc().innerRadius(pie.innerRadius).outerRadius(outer).cornerRadius(pie.cornerRadius).padAngle(pie.padAngle).startAngle(geometry.startAngle).endAngle(geometry.endAngle)(null) ?? "";
  const mid = (target.startAngle + target.endAngle) / 2;
  const shift = isActive && hoverEffect === "translate" ? polarPoint(mid, offset) : { x: 0, y: 0 };
  const paint = chartColorVar(role, index);
  const ditherOptions = resolvePolarDither(dither, { kind: "radial" });
  const patterned = !(ditherOptions || fillProp) && preset !== void 0;
  let fill = paint;
  if (ditherOptions) {
    fill = `url(#${id}-dither)`;
  } else if (fillProp) {
    fill = fillProp;
  } else if (preset) {
    fill = chartPatternFill(`${id}-pattern`);
  }
  return <m.g
    data-slot="chart-pie-slice"
    data-series={datum.label}
    className={className}
    initial={false}
    animate={{ opacity: dimmed ? 0.4 : 1, x: shift.x, y: shift.y }}
    transition={hoverTransition(pie.motion, reducedMotion)}
    onPointerEnter={pie.interactive ? () => pie.setActiveIndex(index) : void 0}
  >
      <defs>
        {ditherOptions ? <PolarDitherPattern
    arc={{
      endAngle: target.endAngle,
      innerRadius: pie.innerRadius,
      outerRadius: pie.radius,
      startAngle: target.startAngle
    }}
    color={role}
    id={`${id}-dither`}
    index={index}
    options={ditherOptions}
  /> : null}
        {patterned && preset ? <ChartPattern
    id={`${id}-pattern`}
    preset={preset}
    color={role}
    tint={PATTERN_PRESET_TINT}
  /> : null}
        {showGlow ? <filter
    id={`${id}-glow`}
    x="-50%"
    y="-50%"
    width="200%"
    height="200%"
  >
            <feGaussianBlur stdDeviation={6} />
          </filter> : null}
      </defs>
      {showGlow && isActive ? <path d={path} fill={paint} opacity={0.5} filter={`url(#${id}-glow)`} /> : null}
      <path
    data-mark="pie-slice"
    data-index={index}
    data-start-angle={target.startAngle}
    data-end-angle={target.endAngle}
    data-drawn-end-angle={geometry.endAngle}
    d={path}
    fill={fill}
    stroke={patterned ? paint : void 0}
    strokeWidth={patterned ? 1 : void 0}
  />
    </m.g>;
}
export {
  PieSlice
};
