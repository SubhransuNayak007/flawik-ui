import React from "react";
"use client";
import {
  CHART_CHROME,
  chartColorAlpha,
  chartColorVar,
  useChartId
} from "../chart";
import {
  hoverTransition,
  PolarDitherPattern,
  resolvePolarDither
} from "../polar-chart";
import { motion as m, useReducedMotion } from "framer-motion";
import { useRadar } from "./radar-context";
function RadarArea({
  index,
  color,
  dither,
  fill,
  showPoints = true,
  showGlow = false,
  className
}) {
  const radar = useRadar();
  const reducedMotion = useReducedMotion() === true;
  const id = useChartId("radar-area");
  const datum = radar.data[index];
  if (!datum) {
    return null;
  }
  const role = color ?? radar.colorFor(index);
  const paint = chartColorVar(role, index);
  const points = radar.metrics.map((metric) => ({
    key: metric.key,
    ...radar.getPointPosition(index, metric.key)
  }));
  const polygon = points.map((p) => `${p.x},${p.y}`).join(" ");
  const isActive = radar.hoveredIndex === index;
  const dimmed = radar.hoveredIndex !== null && !isActive;
  const ditherOptions = resolvePolarDither(dither, {
    from: 0.1,
    kind: "radial",
    to: 0.9
  });
  let areaFill = fill ?? chartColorAlpha(role, isActive ? 0.32 : 0.18, index);
  if (ditherOptions) {
    areaFill = `url(#${id}-dither)`;
  }
  return <m.g
    data-slot="chart-radar-area"
    data-series={datum.label}
    className={className}
    initial={false}
    animate={{ opacity: dimmed ? 0.3 : 1 }}
    transition={hoverTransition(radar.motion, reducedMotion)}
  >
      {showGlow || ditherOptions ? <defs>
          {ditherOptions ? <PolarDitherPattern
    arc={{
      endAngle: Math.PI * 2,
      innerRadius: 0,
      outerRadius: radar.radius,
      startAngle: 0
    }}
    color={role}
    id={`${id}-dither`}
    index={index}
    options={ditherOptions}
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
        </defs> : null}
      {showGlow && isActive ? <polygon
    points={polygon}
    fill={paint}
    opacity={0.4}
    filter={`url(#${id}-glow)`}
  /> : null}
      <polygon
    data-mark="radar-area"
    points={polygon}
    fill={areaFill}
    stroke={paint}
    strokeWidth={2}
    strokeLinejoin="round"
    onPointerEnter={radar.interactive ? () => radar.setHoveredIndex(index) : void 0}
  />
      {showPoints ? points.map((p, i) => <circle
    key={p.key}
    data-mark="radar-point"
    data-metric={p.key}
    cx={p.x}
    cy={p.y}
    r={radar.activeMetric === i && (isActive || radar.hoveredIndex === null) ? 5 : 3.5}
    fill={CHART_CHROME.surface}
    stroke={paint}
    strokeWidth={2}
    style={{
      ...radar.interactive ? { cursor: "pointer" } : void 0
    }}
    onPointerEnter={radar.interactive ? () => radar.setHoveredIndex(index) : void 0}
    onClick={radar.interactive ? () => radar.clickPoint(index, p.key) : void 0}
  />) : null}
    </m.g>;
}
export {
  RadarArea
};
