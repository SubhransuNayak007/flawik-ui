import React from "react";
"use client";
import { CHART_CHROME, chartColorVar } from "./chart-colors";
import { useChart, withChartRole } from "./chart-context";
import { useChartId } from "./chart-patterns";
function ChartGridImpl({
  horizontal = true,
  vertical = false,
  numTicksRows = 5,
  numTicksColumns = 10,
  rowTickValues,
  stroke,
  loadingStroke,
  strokeOpacity = 1,
  strokeWidth = 1,
  strokeDasharray = "4 4",
  highlightRowValues,
  highlightRowStroke = "foreground",
  highlightRowStrokeOpacity = 0.6,
  highlightRowStrokeWidth = 1,
  highlightRowStrokeDasharray = "0",
  fadeHorizontal = false,
  fadeVertical = false,
  hideHorizontalEdgeLines = false,
  hideVerticalEdgeLines = false,
  yAxisId = "left",
  className
}) {
  const {
    innerWidth,
    innerHeight,
    valueScale,
    orientation,
    data,
    categoryAt,
    status
  } = useChart();
  const id = useChartId("grid");
  const scale = valueScale(yAxisId);
  let paint = CHART_CHROME.grid;
  if (status === "loading" && loadingStroke) {
    paint = chartColorVar(loadingStroke);
  } else if (stroke) {
    paint = chartColorVar(stroke);
  }
  const dash = strokeDasharray === "0" ? void 0 : strokeDasharray;
  const valueTicks = rowTickValues ?? scale.ticks(numTicksRows);
  const valueLines = valueTicks.map((v) => scale(v)).filter(Number.isFinite);
  const step = Math.max(
    1,
    Math.ceil(data.length / Math.max(1, numTicksColumns))
  );
  const categoryLines = data.map((_, i) => i).filter((i) => i % step === 0).map((i) => categoryAt(i)).filter(Number.isFinite);
  const across = orientation === "vertical" ? { cols: categoryLines, rows: valueLines } : { cols: valueLines, rows: categoryLines };
  const rows = hideHorizontalEdgeLines ? across.rows.slice(1, -1) : across.rows;
  const cols = hideVerticalEdgeLines ? across.cols.slice(1, -1) : across.cols;
  return <g data-slot="chart-grid" className={className}>
      {fadeHorizontal || fadeVertical ? <defs>
          <linearGradient id={`${id}-fade-h`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="white" stopOpacity={0} />
            <stop offset="0.15" stopColor="white" stopOpacity={1} />
            <stop offset="0.85" stopColor="white" stopOpacity={1} />
            <stop offset="1" stopColor="white" stopOpacity={0} />
          </linearGradient>
          <linearGradient id={`${id}-fade-v`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="white" stopOpacity={0} />
            <stop offset="0.15" stopColor="white" stopOpacity={1} />
            <stop offset="0.85" stopColor="white" stopOpacity={1} />
            <stop offset="1" stopColor="white" stopOpacity={0} />
          </linearGradient>
          <mask id={`${id}-mask-h`}>
            <rect
    width={innerWidth}
    height={innerHeight}
    fill={`url(#${id}-fade-h)`}
  />
          </mask>
          <mask id={`${id}-mask-v`}>
            <rect
    width={innerWidth}
    height={innerHeight}
    fill={`url(#${id}-fade-v)`}
  />
          </mask>
        </defs> : null}
      {horizontal ? <g mask={fadeHorizontal ? `url(#${id}-mask-h)` : void 0}>
          {rows.map((y, i) => <line
    key={`h-${i}`}
    x1={0}
    x2={innerWidth}
    y1={y}
    y2={y}
    stroke={paint}
    strokeOpacity={strokeOpacity}
    strokeWidth={strokeWidth}
    strokeDasharray={dash}
    shapeRendering="crispEdges"
  />)}
        </g> : null}
      {vertical ? <g mask={fadeVertical ? `url(#${id}-mask-v)` : void 0}>
          {cols.map((x, i) => <line
    key={`v-${i}`}
    x1={x}
    x2={x}
    y1={0}
    y2={innerHeight}
    stroke={paint}
    strokeOpacity={strokeOpacity}
    strokeWidth={strokeWidth}
    strokeDasharray={dash}
    shapeRendering="crispEdges"
  />)}
        </g> : null}
      {highlightRowValues?.map((value) => {
    const p = scale(value);
    if (!Number.isFinite(p)) {
      return null;
    }
    const isVertical = orientation === "vertical";
    return <line
      key={`hl-${value}`}
      data-slot="chart-grid-highlight"
      x1={isVertical ? 0 : p}
      x2={isVertical ? innerWidth : p}
      y1={isVertical ? p : 0}
      y2={isVertical ? p : innerHeight}
      stroke={chartColorVar(highlightRowStroke)}
      strokeOpacity={highlightRowStrokeOpacity}
      strokeWidth={highlightRowStrokeWidth}
      strokeDasharray={highlightRowStrokeDasharray === "0" ? void 0 : highlightRowStrokeDasharray}
    />;
  })}
    </g>;
}
const ChartGrid = withChartRole(ChartGridImpl, {});
export {
  ChartGrid
};
