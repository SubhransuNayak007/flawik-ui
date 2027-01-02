import React from "react";
"use client";
import {
  categoryPixelOf,
  categoryStep,
  FadeMask,
  isContinuous,
  rowDates,
  xValueToNumber
} from "./chart-annotation-shared";
import {
  chartColorAlpha,
  chartColorVar
} from "./chart-colors";
import {
  useChart,
  withChartRole
} from "./chart-context";
import {
  ChartPattern,
  chartPatternFill,
  useChartId
} from "./chart-patterns";
const DEFAULT_OPACITY = {
  gradient: 0.12,
  none: 0,
  pattern: 0.3,
  solid: 0.06
};
const LABEL_GAP = 6;
const LABEL_FLIP_ROOM = 96;
function datePixel(chart, value, dateKey) {
  if (isContinuous(chart)) {
    return categoryPixelOf(chart, value);
  }
  const target = xValueToNumber(value);
  const dates = rowDates(chart, dateKey);
  const i = dates.findIndex((d) => d !== null && d.getTime() >= target);
  if (i === -1) {
    return Number.POSITIVE_INFINITY;
  }
  return chart.categoryAt(i) - categoryStep(chart) / 2;
}
function ChartDeadlineImpl({
  date,
  endDate,
  color = "negative",
  fillType = "pattern",
  fillOpacity,
  gradientToOpacity = 0,
  pattern = "diagonal-up",
  patternScale = 1.5,
  patternStrokeWidth = 1,
  fade = true,
  fadeLength = 0.5,
  showLine = true,
  stroke,
  strokeWidth = 1,
  strokeDasharray,
  strokeOpacity = 0.5,
  label,
  labelPosition = "top",
  labelColor,
  dateKey,
  className
}) {
  const chart = useChart();
  const id = useChartId("deadline");
  if (chart.orientation !== "vertical") {
    return null;
  }
  const w = chart.innerWidth;
  const h = chart.innerHeight;
  const x0 = datePixel(chart, date, dateKey);
  if (!Number.isFinite(x0) || x0 > w) {
    return null;
  }
  const rawEnd = endDate === void 0 ? w : datePixel(chart, endDate, dateKey);
  const left = Math.max(0, x0);
  const right = Math.min(w, Number.isFinite(rawEnd) ? rawEnd : w);
  const regionWidth = Math.max(0, right - left);
  const opacity = fillOpacity ?? DEFAULT_OPACITY[fillType];
  const fadeStart = Math.min(1, Math.max(0, fadeLength));
  const lineVisible = showLine && x0 >= 0;
  const flip = x0 > w - LABEL_FLIP_ROOM;
  const paint = chartColorVar(color);
  let regionFill;
  if (fillType === "solid") {
    regionFill = chartColorAlpha(color, opacity);
  } else if (fillType === "gradient") {
    regionFill = `url(#${id}-gradient)`;
  } else if (fillType === "pattern") {
    regionFill = chartPatternFill(`${id}-pattern`);
  }
  return <g data-slot="chart-deadline" className={className} pointerEvents="none">
      <defs>
        {fillType === "pattern" && <ChartPattern
    id={`${id}-pattern`}
    preset={pattern}
    color={color}
    scale={patternScale}
    strokeWidth={patternStrokeWidth}
    opacity={opacity}
  />}
        {fillType === "gradient" && <linearGradient
    id={`${id}-gradient`}
    gradientUnits="userSpaceOnUse"
    x1={left}
    x2={right}
    y1={0}
    y2={0}
  >
            <stop offset="0" stopColor={paint} stopOpacity={opacity} />
            <stop
    offset="1"
    stopColor={paint}
    stopOpacity={gradientToOpacity}
  />
          </linearGradient>}
        {fade && regionWidth > 0 && <FadeMask
    id={`${id}-fade`}
    x={left}
    y={0}
    width={regionWidth}
    height={h}
    direction="horizontal"
    fade={{ end: fadeStart, start: 0 }}
  />}
      </defs>
      {regionFill && regionWidth > 0 && <rect
    data-mark="deadline-region"
    x={left}
    y={0}
    width={regionWidth}
    height={h}
    fill={regionFill}
    mask={fade ? `url(#${id}-fade)` : void 0}
  />}
      {lineVisible ? <line
    data-mark="deadline-line"
    x1={x0}
    x2={x0}
    y1={0}
    y2={h}
    stroke={chartColorVar(stroke ?? color)}
    strokeWidth={strokeWidth}
    strokeOpacity={strokeOpacity}
    strokeDasharray={strokeDasharray}
    shapeRendering="crispEdges"
  /> : null}
      {label && x0 >= 0 && <text
    data-mark="deadline-label"
    x={flip ? x0 - LABEL_GAP : x0 + LABEL_GAP}
    y={labelPosition === "top" ? 12 : h - LABEL_GAP}
    textAnchor={flip ? "end" : "start"}
    fill={chartColorVar(labelColor ?? color)}
    className="font-medium font-sans text-xs tabular-nums"
  >
          {label}
        </text>}
    </g>;
}
const ChartDeadline = withChartRole(ChartDeadlineImpl, {});
export {
  ChartDeadline
};
