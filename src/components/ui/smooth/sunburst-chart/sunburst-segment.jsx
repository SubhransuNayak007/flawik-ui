import React from "react";
"use client";
import {
  CHART_CHROME,
  ChartPattern,
  chartColorVar,
  chartPatternFill,
  PATTERN_PRESET_TINT,
  useChartId
} from "../chart";
import {
  hoverTransition,
  PolarDitherPattern,
  resolvePolarDither
} from "../polar-chart";
import { arc as d3Arc } from "d3-shape";
import { motion as m, useReducedMotion } from "framer-motion";
import { useSunburst } from "./sunburst-context";
function segmentOpacity(visible, dimmed) {
  if (!visible) {
    return 0;
  }
  return dimmed ? 0.25 : 1;
}
function segmentFill(fill, preset, id, paint) {
  if (fill) {
    return fill;
  }
  return preset ? chartPatternFill(`${id}-pattern`) : paint;
}
function SunburstSegment({
  index,
  color,
  pattern,
  dither,
  fill,
  fillOpacity,
  className
}) {
  const sun = useSunburst();
  const reducedMotion = useReducedMotion() === true;
  const id = useChartId("sunburst-segment");
  const arc = sun.arcs[index];
  const geometry = sun.drawn[index];
  if (!(arc && geometry)) {
    return null;
  }
  const role = color ?? sun.colorFor(index);
  const ditherOptions = resolvePolarDither(dither, {
    from: 1,
    kind: "radial",
    to: 0.2
  });
  const ditherFill = ditherOptions ? `url(#${id}-dither)` : void 0;
  const ownFill = ditherFill ?? fill;
  const preset = ownFill ? void 0 : pattern ?? arc.pattern;
  const paint = chartColorVar(role, arc.branchIndex);
  const opacity = fillOpacity ?? Math.max(0.4, 1 - 0.18 * (Math.max(1, geometry.relativeDepth) - 1));
  const dimmed = sun.hoveredIndex !== null && !sun.hoverPath.has(arc.id) && geometry.visible;
  const path = geometry.visible && geometry.endAngle > geometry.startAngle ? d3Arc().innerRadius(geometry.innerRadius).outerRadius(Math.max(geometry.innerRadius, geometry.outerRadius - 1)).padAngle(4e-3).padRadius(sun.radius).cornerRadius(2).startAngle(geometry.startAngle).endAngle(geometry.endAngle)(null) ?? "" : "";
  const clickable = sun.interactive && arc.hasChildren && geometry.visible;
  return <m.g
    data-slot="chart-sunburst-segment"
    data-series={arc.id}
    className={className}
    initial={false}
    animate={{ opacity: segmentOpacity(geometry.visible, dimmed) }}
    transition={hoverTransition(sun.motion, reducedMotion)}
    onPointerEnter={sun.interactive && geometry.visible ? () => sun.setHoveredIndex(index) : void 0}
    onClick={clickable ? () => sun.zoomTo(arc.id) : void 0}
    style={{ ...clickable ? { cursor: "pointer" } : void 0 }}
  >
      {preset || ditherOptions ? <defs>
          {ditherOptions && geometry.visible ? <PolarDitherPattern
    arc={{
      endAngle: geometry.endAngle,
      innerRadius: sun.ringWidth,
      outerRadius: sun.radius,
      startAngle: geometry.startAngle
    }}
    color={role}
    id={`${id}-dither`}
    index={arc.branchIndex}
    options={ditherOptions}
  /> : null}
          {preset ? <ChartPattern
    id={`${id}-pattern`}
    preset={preset}
    color={role}
    tint={PATTERN_PRESET_TINT}
  /> : null}
        </defs> : null}
      <path
    data-mark="sunburst-segment"
    data-index={index}
    data-id={arc.id}
    data-visible={geometry.visible ? "true" : "false"}
    data-drawn-end-angle={geometry.endAngle}
    d={path}
    fill={segmentFill(ownFill, preset, id, paint)}
    fillOpacity={preset || ownFill ? 1 : opacity}
    stroke={CHART_CHROME.surface}
    strokeWidth={1}
  />
    </m.g>;
}
export {
  SunburstSegment
};
