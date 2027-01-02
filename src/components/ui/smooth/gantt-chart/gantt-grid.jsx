import React from "react";
"use client";
import {
  CHART_CHROME,
  ChartPattern,
  chartColorVar,
  chartPatternFill,
  useChartId
} from "../chart";
import { ganttPart, useGantt, useGanttLayer } from "./gantt-context";
import {
  ganttDayOffset,
  ganttTierOpacity,
  ganttTierTicks,
  ganttWeekendRuns,
  parseGanttDate
} from "./gantt-scale";
function GanttGridImpl({
  tiers = ["month", "week", "day"],
  fadeVertical,
  strokeDasharray = "4 4",
  stroke,
  horizontal
}) {
  const layer = useGanttLayer();
  const chart = useGantt();
  const id = useChartId("gantt-grid");
  if (layer !== "background") {
    return null;
  }
  const {
    horizon,
    x,
    today,
    weekStartsOn,
    targetDayWidth,
    rowsHeight,
    rowHeight,
    rowWindow,
    plotWidth
  } = chart;
  const paint = stroke ? chartColorVar(stroke) : CHART_CHROME.grid;
  const dash = strokeDasharray === "none" ? void 0 : strokeDasharray;
  const seen = /* @__PURE__ */ new Set();
  const lines = [];
  for (const tier of [...tiers].sort(
    (a, b) => ["quarter", "month", "week", "day"].indexOf(a) - ["quarter", "month", "week", "day"].indexOf(b)
  )) {
    const opacity = tier === "month" || tier === "quarter" ? 1 : ganttTierOpacity(tier, targetDayWidth) * 0.7;
    if (opacity <= 0) {
      continue;
    }
    for (const tick of ganttTierTicks(
      tier,
      horizon.start,
      horizon.end,
      today,
      weekStartsOn
    )) {
      if (seen.has(tick.day)) {
        continue;
      }
      seen.add(tick.day);
      lines.push({ day: tick.day, opacity, tier });
    }
  }
  const top = fadeVertical === true || fadeVertical === "top";
  const bottom = fadeVertical === true || fadeVertical === "bottom";
  return <g
    data-slot="gantt-grid"
    mask={fadeVertical ? `url(#${id}-mask)` : void 0}
  >
      {fadeVertical ? <defs>
          <linearGradient id={`${id}-fade`} x1="0" x2="0" y1="0" y2="1">
            <stop
    offset="0"
    stopColor={CHART_CHROME.foreground}
    stopOpacity={top ? 0 : 1}
  />
            <stop
    offset="0.15"
    stopColor={CHART_CHROME.foreground}
    stopOpacity={1}
  />
            <stop
    offset="0.85"
    stopColor={CHART_CHROME.foreground}
    stopOpacity={1}
  />
            <stop
    offset="1"
    stopColor={CHART_CHROME.foreground}
    stopOpacity={bottom ? 0 : 1}
  />
          </linearGradient>
          <mask
    style={{ maskType: "alpha" }}
    id={`${id}-mask`}
    maskUnits="userSpaceOnUse"
    x={0}
    y={0}
    width={plotWidth}
    height={rowsHeight}
  >
            <rect
    x={0}
    y={0}
    width={plotWidth}
    height={rowsHeight}
    fill={`url(#${id}-fade)`}
  />
          </mask>
        </defs> : null}
      {lines.map((line) => <line
    key={line.day}
    data-tier={line.tier}
    x1={x(line.day)}
    x2={x(line.day)}
    y1={0}
    y2={rowsHeight}
    stroke={paint}
    strokeDasharray={dash}
    opacity={line.opacity}
  />)}
      {horizontal ? Array.from(
    { length: Math.max(0, rowWindow.end - rowWindow.start - 1) },
    (_, i) => {
      const y = (rowWindow.start + i + 1) * rowHeight;
      return <line
        key={y}
        x1={0}
        x2={plotWidth}
        y1={y}
        y2={y}
        stroke={paint}
      />;
    }
  ) : null}
    </g>;
}
const GanttGrid = ganttPart(GanttGridImpl);
function GanttWeekendsImpl({
  weekendDays = [6, 0],
  fillType = "pattern",
  fill = "comparison",
  fillOpacity,
  pattern = "diagonal-up",
  patternScale = 1.5,
  patternStrokeWidth = 1,
  minDayWidth = 2
}) {
  const layer = useGanttLayer();
  const chart = useGantt();
  const id = useChartId("gantt-weekends");
  if (layer !== "background") {
    return null;
  }
  const { horizon, x, today, dayWidth, rowsHeight } = chart;
  const fade = Math.min(
    1,
    Math.max(0, (dayWidth - minDayWidth) / Math.max(1, minDayWidth))
  );
  if (fade <= 0) {
    return null;
  }
  const opacity = (fillOpacity ?? (fillType === "pattern" ? 0.22 : 0.04)) * fade;
  const runs = ganttWeekendRuns(horizon.start, horizon.end, today, weekendDays);
  const paint = fillType === "pattern" ? chartPatternFill(id) : chartColorVar(fill);
  return <g data-slot="gantt-weekends" opacity={opacity}>
      {fillType === "pattern" ? <defs>
          <ChartPattern
    id={id}
    preset={pattern}
    color={fill}
    scale={patternScale}
    strokeWidth={patternStrokeWidth}
  />
        </defs> : null}
      {runs.map((run) => <rect
    key={run.start}
    data-mark="gantt-weekend"
    x={x(run.start)}
    y={0}
    width={x(run.end) - x(run.start)}
    height={rowsHeight}
    fill={paint}
  />)}
    </g>;
}
const GanttWeekends = ganttPart(GanttWeekendsImpl);
function GanttDeadlineImpl({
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
  labelColor
}) {
  const layer = useGanttLayer();
  const chart = useGantt();
  const id = useChartId("gantt-deadline");
  if (layer !== "background" && layer !== "foreground") {
    return null;
  }
  const { x, today, plotWidth, rowsHeight } = chart;
  const start = parseGanttDate(date);
  if (!start) {
    return null;
  }
  const end = parseGanttDate(endDate ?? null);
  const x0 = x(ganttDayOffset(start, today));
  const x1 = end ? x(ganttDayOffset(end, today)) : plotWidth;
  if (layer === "foreground") {
    if (!label) {
      return null;
    }
    const flip = x0 > plotWidth - 96;
    return <text
      data-slot="gantt-deadline-label"
      x={flip ? x0 - 6 : x0 + 6}
      y={labelPosition === "top" ? 12 : rowsHeight - 6}
      textAnchor={flip ? "end" : "start"}
      fill={chartColorVar(labelColor ?? color)}
      className="font-medium text-xs"
    >
        {label}
      </text>;
  }
  let opacity = 0.06;
  let paint = chartColorVar(color);
  if (fillType === "pattern") {
    opacity = 0.3;
    paint = chartPatternFill(`${id}-p`);
  } else if (fillType === "gradient") {
    opacity = 0.12;
    paint = `url(#${id}-g)`;
  }
  opacity = fillOpacity ?? opacity;
  const width = Math.max(0, x1 - x0);
  return <g data-slot="gantt-deadline">
      <defs>
        {fillType === "pattern" ? <ChartPattern
    id={`${id}-p`}
    preset={pattern}
    color={color}
    scale={patternScale}
    strokeWidth={patternStrokeWidth}
  /> : null}
        {fillType === "gradient" ? <linearGradient id={`${id}-g`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={chartColorVar(color)} stopOpacity={1} />
            <stop
    offset="1"
    stopColor={chartColorVar(color)}
    stopOpacity={gradientToOpacity / Math.max(opacity, 1e-6)}
  />
          </linearGradient> : null}
        {fade ? <linearGradient id={`${id}-fade`} x1="0" x2="1" y1="0" y2="0">
            <stop
    offset="0"
    stopColor={CHART_CHROME.foreground}
    stopOpacity={1}
  />
            <stop
    offset={1 - Math.min(1, Math.max(0, fadeLength))}
    stopColor={CHART_CHROME.foreground}
    stopOpacity={1}
  />
            <stop
    offset="1"
    stopColor={CHART_CHROME.foreground}
    stopOpacity={0}
  />
          </linearGradient> : null}
        {fade ? <mask
    style={{ maskType: "alpha" }}
    id={`${id}-mask`}
    maskUnits="userSpaceOnUse"
    x={x0}
    y={0}
    width={width}
    height={rowsHeight}
  >
            <rect
    x={x0}
    y={0}
    width={width}
    height={rowsHeight}
    fill={`url(#${id}-fade)`}
  />
          </mask> : null}
      </defs>
      {fillType !== "none" && width > 0 ? <rect
    data-mark="gantt-deadline-region"
    x={x0}
    y={0}
    width={width}
    height={rowsHeight}
    fill={paint}
    opacity={opacity}
    mask={fade ? `url(#${id}-mask)` : void 0}
  /> : null}
      {showLine ? <line
    x1={x0}
    x2={x0}
    y1={0}
    y2={rowsHeight}
    stroke={chartColorVar(stroke ?? color)}
    strokeWidth={strokeWidth}
    strokeDasharray={strokeDasharray}
    strokeOpacity={strokeOpacity}
  /> : null}
    </g>;
}
const GanttDeadline = ganttPart(GanttDeadlineImpl);
export {
  GanttDeadline,
  GanttGrid,
  GanttWeekends
};
