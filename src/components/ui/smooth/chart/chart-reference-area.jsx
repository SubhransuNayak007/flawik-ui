import React from "react";
"use client";
import {
  categoryLength,
  categoryPixelOf,
  categoryStep,
  FadeMask,
  hasFade,
  isContinuous,
  valueLength
} from "./chart-annotation-shared";
import {
  chartColorAlpha,
  chartColorVar
} from "./chart-colors";
import { useChart, withChartRole } from "./chart-context";
import {
  ChartPattern,
  chartPatternFill,
  useChartId
} from "./chart-patterns";
function ChartReferenceAreaImpl({
  y1,
  y2,
  x1,
  x2,
  yAxisId = "left",
  fill,
  fillOpacity = 0.12,
  pattern = "none",
  patternColor,
  patternScale,
  patternStrokeWidth,
  patternTileBackground,
  stroke,
  strokeWidth = 1,
  strokeStyle = "solid",
  strokeDasharray = "4 4",
  fadeEdges = true,
  fadeEdgesLength = 10,
  showMarkers = false,
  markerColor,
  markerSize = 6,
  ifOverflow = "hidden",
  className
}) {
  const chart = useChart();
  const id = useChartId("reference-area");
  const scale = chart.valueScale(yAxisId);
  const vLen = valueLength(chart);
  const cLen = categoryLength(chart);
  const vertical = chart.orientation === "vertical";
  const lowValue = y1 === void 0 ? void 0 : Math.min(y1, y2 ?? y1);
  const highValue = y2 === void 0 ? void 0 : Math.max(y2, y1 ?? y2);
  const valueEdge = (value, fallback) => {
    if (value === void 0) {
      const atBottom = fallback === "low" ? vertical : !vertical;
      return atBottom ? vLen : 0;
    }
    return scale(value);
  };
  let vA = valueEdge(lowValue, "low");
  let vB = valueEdge(highValue, "high");
  if (vA > vB) {
    [vA, vB] = [vB, vA];
  }
  const step = categoryStep(chart);
  const half = isContinuous(chart) ? 0 : step / 2;
  let cA = x1 === void 0 ? 0 : categoryPixelOf(chart, x1) - half;
  let cB = x2 === void 0 ? cLen : categoryPixelOf(chart, x2) + half;
  if (cA > cB) {
    [cA, cB] = [cB, cA];
  }
  if (ifOverflow === "hidden") {
    vA = Math.max(0, vA);
    vB = Math.min(vLen, vB);
    cA = Math.max(0, cA);
    cB = Math.min(cLen, cB);
  }
  if (![vA, vB, cA, cB].every(Number.isFinite) || vB <= vA || cB <= cA) {
    return null;
  }
  const rect = vertical ? { height: vB - vA, width: cB - cA, x: cA, y: vA } : { height: cB - cA, width: vB - vA, x: vA, y: cA };
  const fadeSize = fadeEdges ? Math.min(45, Math.max(0, fadeEdgesLength)) / 100 : 0;
  const fade = { end: fadeSize, start: fadeSize };
  const usePattern = pattern !== "none";
  const flatFill = fill ? chartColorAlpha(fill, fillOpacity) : chartColorAlpha("comparison", 0.08);
  const edgePaint = stroke ? chartColorVar(stroke) : void 0;
  const dash = strokeStyle === "dashed" ? strokeDasharray : void 0;
  const bracketPaint = chartColorVar(markerColor ?? stroke ?? "foreground");
  const edges = vertical ? [
    { x1: rect.x, x2: rect.x + rect.width, y1: rect.y, y2: rect.y },
    {
      x1: rect.x,
      x2: rect.x + rect.width,
      y1: rect.y + rect.height,
      y2: rect.y + rect.height
    }
  ] : [
    { x1: rect.x, x2: rect.x, y1: rect.y, y2: rect.y + rect.height },
    {
      x1: rect.x + rect.width,
      x2: rect.x + rect.width,
      y1: rect.y,
      y2: rect.y + rect.height
    }
  ];
  const s = markerSize;
  const brackets = vertical ? (() => {
    const cx = rect.x + rect.width / 2;
    return [
      `M${cx - s},${rect.y} L${cx},${rect.y + s} L${cx + s},${rect.y}`,
      `M${cx - s},${rect.y + rect.height} L${cx},${rect.y + rect.height - s} L${cx + s},${rect.y + rect.height}`
    ];
  })() : (() => {
    const cy = rect.y + rect.height / 2;
    return [
      `M${rect.x},${cy - s} L${rect.x + s},${cy} L${rect.x},${cy + s}`,
      `M${rect.x + rect.width},${cy - s} L${rect.x + rect.width - s},${cy} L${rect.x + rect.width},${cy + s}`
    ];
  })();
  return <g
    data-slot="chart-reference-area"
    className={className}
    pointerEvents="none"
  >
      <defs>
        {usePattern && <ChartPattern
    id={`${id}-pattern`}
    preset={pattern}
    color={patternColor ?? fill ?? "comparison"}
    scale={patternScale}
    strokeWidth={patternStrokeWidth}
    tileBackground={patternTileBackground}
  />}
        {hasFade(fade) && <FadeMask
    id={`${id}-fade`}
    x={rect.x}
    y={rect.y - strokeWidth}
    width={rect.width}
    height={rect.height + strokeWidth * 2}
    direction={vertical ? "horizontal" : "vertical"}
    fade={fade}
  />}
      </defs>
      <g mask={hasFade(fade) ? `url(#${id}-fade)` : void 0}>
        <rect
    data-mark="reference-area"
    {...rect}
    fill={usePattern ? chartPatternFill(`${id}-pattern`) : flatFill}
  />
        {edgePaint ? edges.map((e, i) => <line
    key={i}
    data-mark="reference-area-edge"
    {...e}
    stroke={edgePaint}
    strokeWidth={strokeWidth}
    strokeDasharray={dash}
    shapeRendering="crispEdges"
  />) : null}
      </g>
      {showMarkers ? brackets.map((d, i) => <path
    key={i}
    data-mark="reference-area-marker"
    d={d}
    fill="none"
    stroke={bracketPaint}
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  />) : null}
    </g>;
}
const ChartReferenceArea = withChartRole(ChartReferenceAreaImpl, {});
export {
  ChartReferenceArea
};
