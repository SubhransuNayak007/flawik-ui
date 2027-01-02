import React from "react";
"use client";
import {
  categoryPixelOf,
  fadeInStyle,
  rowIndexOf,
  useRevealed
} from "./chart-annotation-shared";
import { CHART_CHROME, chartColorVar } from "./chart-colors";
import { useChart, withChartRole } from "./chart-context";
const VECTORS = {
  down: [0, 1],
  "down-left": [-1, 1],
  "down-right": [1, 1],
  left: [-1, 0],
  right: [1, 0],
  up: [0, -1],
  "up-left": [-1, -1],
  "up-right": [1, -1]
};
const CHAR_WIDTH = 0.6;
const LABEL_GAP = 4;
function ChartCalloutImpl({
  x,
  y,
  dataKey,
  yAxisId = "left",
  label,
  direction = "up-left",
  flip = true,
  length = 28,
  shelf = 0,
  marker = "square",
  markerSize = 7,
  filled = false,
  color = "foreground",
  labelColor,
  fontSize = 12,
  strokeDasharray,
  className
}) {
  const chart = useChart();
  const revealed = useRevealed(chart);
  const index = rowIndexOf(chart, x);
  let value = y;
  const key = dataKey ?? chart.series[0]?.key;
  if (value === void 0 && key && index !== -1) {
    const series = chart.seriesFor(key);
    const edge = chart.stacked && series?.stackable ? chart.stackOf(key, index) : null;
    value = edge ? edge[1] : chart.valueOf(key, index) ?? void 0;
  }
  if (value === void 0 || chart.orientation !== "vertical") {
    return null;
  }
  const px = index === -1 ? categoryPixelOf(chart, x) : chart.categoryAt(index);
  const py = chart.valueScale(yAxisId)(value);
  if (!(Number.isFinite(px) && Number.isFinite(py))) {
    return null;
  }
  const [baseDx, dy] = VECTORS[direction];
  let dx = baseDx;
  const diagonal = dx !== 0 && dy !== 0;
  const unit = diagonal ? length / Math.SQRT2 : length;
  const labelWidth = label.length * fontSize * CHAR_WIDTH;
  const reach = (sign) => px + sign * (unit + shelf + LABEL_GAP + labelWidth);
  if (flip && dx !== 0) {
    const end2 = reach(dx);
    if (end2 < 0 || end2 > chart.innerWidth) {
      dx = -dx;
    }
  }
  const elbow = { x: px + dx * unit, y: py + dy * unit };
  const end = diagonal ? { x: elbow.x + dx * shelf, y: elbow.y } : elbow;
  const leader = diagonal && shelf > 0 ? `M${px},${py} L${elbow.x},${elbow.y} L${end.x},${end.y}` : `M${px},${py} L${end.x},${end.y}`;
  let anchor = "middle";
  if (dx < 0) {
    anchor = "end";
  } else if (dx > 0) {
    anchor = "start";
  }
  const textX = end.x + dx * LABEL_GAP;
  let textY = end.y + fontSize / 3;
  if (dy < 0) {
    textY = end.y - LABEL_GAP;
  } else if (dy > 0) {
    textY = end.y + fontSize + LABEL_GAP / 2;
  }
  const paint = chartColorVar(color);
  const markerFill = filled ? paint : CHART_CHROME.surface;
  const h = markerSize / 2;
  return <g
    data-slot="callout"
    className={className}
    pointerEvents="none"
    style={{ ...fadeInStyle(chart, revealed) }}
  >
      <path
    data-slot="callout-leader"
    d={leader}
    fill="none"
    stroke={paint}
    strokeWidth={1}
    strokeDasharray={strokeDasharray}
  />
      {marker === "square" && <rect
    data-slot="callout-marker"
    x={px - h}
    y={py - h}
    width={markerSize}
    height={markerSize}
    fill={markerFill}
    stroke={paint}
    strokeWidth={1.5}
  />}
      {marker === "circle" && <circle
    data-slot="callout-marker"
    cx={px}
    cy={py}
    r={h}
    fill={markerFill}
    stroke={paint}
    strokeWidth={1.5}
  />}
      {marker === "diamond" && <path
    data-slot="callout-marker"
    d={`M${px},${py - h} L${px + h},${py} L${px},${py + h} L${px - h},${py} Z`}
    fill={markerFill}
    stroke={paint}
    strokeWidth={1.5}
  />}
      <text
    data-slot="callout-label"
    x={textX}
    y={textY}
    textAnchor={anchor}
    fontSize={fontSize}
    fill={chartColorVar(labelColor ?? color)}
    className="font-medium font-sans tabular-nums"
  >
        {label}
      </text>
    </g>;
}
const ChartCallout = withChartRole(ChartCalloutImpl, {});
export {
  ChartCallout
};
