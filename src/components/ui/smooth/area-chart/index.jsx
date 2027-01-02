import React from "react";
"use client";
import {
  areaPath,
  CartesianChart,
  CHART_CHROME,
  ChartPattern,
  chartColorVar,
  chartPatternFill,
  highlightWindow,
  linePath,
  resolveCurve,
  resolveFadeEdges,
  SeriesMarkers,
  useChart,
  useChartId,
  useSeriesPoints,
  withChartRole
} from "../chart";
import {
  ditherPath
} from "../chart-dither-pattern";
import { useMemo } from "react";
function AreaChart(props) {
  return <CartesianChart
    {...props}
    options={{ name: "area-chart", skeleton: "block" }}
  />;
}
const LABEL_SPACING = 80;
const LABEL_OFFSET = 8;
function sampleIndexes(count, length) {
  const indexes = Array.from(
    { length: count },
    (_, i) => Math.round(i * (length - 1) / Math.max(1, count - 1))
  );
  return Array.from(new Set(indexes));
}
function EdgeFadeGradient({
  id,
  left,
  right
}) {
  return <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="white" stopOpacity={left ? 0 : 1} />
      <stop offset={left / 100} stopColor="white" stopOpacity={1} />
      <stop offset={1 - right / 100} stopColor="white" stopOpacity={1} />
      <stop offset="1" stopColor="white" stopOpacity={right ? 0 : 1} />
    </linearGradient>;
}
function areaFill(fill, pattern, id) {
  if (fill) {
    return fill;
  }
  return pattern ? chartPatternFill(`${id}-pattern`) : `url(#${id}-fill)`;
}
function heightAt(points, x, key) {
  let prev = null;
  for (const p of points) {
    if (!p.defined) {
      continue;
    }
    if (p.x >= x) {
      if (!prev || p.x === prev.x) {
        return p[key];
      }
      const t = (x - prev.x) / (p.x - prev.x);
      return prev[key] + (p[key] - prev[key]) * t;
    }
    prev = p;
  }
  return prev ? prev[key] : null;
}
function useAreaDither(points, options, plotHeight, stacked) {
  const key = options ? JSON.stringify(options) : "";
  return useMemo(() => {
    if (!options) {
      return "";
    }
    const defined = points.filter((p) => p.defined);
    if (defined.length === 0 || plotHeight <= 0) {
      return "";
    }
    const relative = Math.min(
      1,
      Math.max(0, options.relative ?? (stacked ? 1 : 0.35))
    );
    const left = Math.min(...defined.map((p) => p.x));
    const right = Math.max(...defined.map((p) => p.x));
    const top = Math.min(...defined.map((p) => p.y));
    const bottom = Math.max(...defined.map((p) => p.y0));
    return ditherPath({
      cell: options.cell ?? 3,
      density: (x, y) => {
        const lineY = heightAt(defined, x, "y") ?? top;
        const baseY = heightAt(defined, x, "y0") ?? bottom;
        const absolute = y / plotHeight;
        const own = (y - lineY) / Math.max(1, baseY - lineY);
        return 1 - (absolute + (own - absolute) * relative);
      },
      gamma: options.gamma ?? 1,
      gap: options.gap ?? 0,
      height: bottom - top,
      matrix: options.matrix ?? 8,
      width: right - left,
      x: left,
      y: top
    }).d;
  }, [points, key, plotHeight, stacked]);
}
function AreaImpl({
  dataKey,
  yAxisId = "left",
  color,
  strokeColor,
  fillOpacity = 0.32,
  gradientToOpacity = 0,
  fadeBottom,
  strokeWidth = 2,
  curve,
  animate = true,
  showLine = true,
  showHighlight = true,
  fadeEdges,
  showMarkers = false,
  markers,
  connectNulls = true,
  dashFromIndex,
  dashArray = "4 4",
  pattern,
  dither,
  fill,
  showValue = false,
  valueLabelMinCount = 2,
  valueLabelMaxCount,
  valueLabelFormatter,
  valueLabelColor,
  fadeValueLabels = false,
  className
}) {
  const chart = useChart();
  const id = useChartId("area");
  const series = chart.seriesFor(dataKey);
  const role = color ?? series?.color;
  const index = series?.index ?? 0;
  const points = useSeriesPoints(dataKey, { yAxisId });
  const curveFn = resolveCurve(curve);
  const fade = resolveFadeEdges(fadeEdges);
  const masked = fade.left > 0 || fade.right > 0;
  const fillPaint = chartColorVar(role, index);
  let ditherOptions = null;
  if (dither) {
    ditherOptions = dither === true ? {} : dither;
  }
  const ditherD = useAreaDither(
    points,
    ditherOptions,
    chart.innerHeight,
    chart.stacked
  );
  const linePaint = chartColorVar(strokeColor ?? role, index);
  const fillD = areaPath(points, curveFn, connectNulls);
  const dashed = dashFromIndex !== void 0;
  const solid = dashed ? points.slice(0, dashFromIndex + 1) : points;
  const tail = dashed ? points.slice(dashFromIndex) : [];
  const lineD = linePath(solid, curveFn, connectNulls);
  const tailD = tail.length > 1 ? linePath(tail, curveFn, connectNulls) : "";
  const highlight = showHighlight ? highlightWindow(points, chart.activeIndex) : null;
  const fadesBottom = fadeBottom !== void 0;
  const bottomStart = fadesBottom ? 1 - Math.min(100, Math.max(0, fadeBottom)) / 100 : 0;
  const bottomOpacity = fadesBottom ? 0 : gradientToOpacity;
  const labelCount = Math.max(
    valueLabelMinCount,
    Math.min(
      valueLabelMaxCount ?? Math.floor(chart.innerWidth / LABEL_SPACING),
      points.length
    )
  );
  const labelIndexes = showValue ? sampleIndexes(labelCount, points.length) : [];
  const formatLabel = valueLabelFormatter ?? chart.format.value;
  const labelPaint = valueLabelColor ? chartColorVar(valueLabelColor) : linePaint;
  const maskUrl = masked ? `url(#${id}-mask)` : void 0;
  return <g
    className={className}
    clipPath={animate ? `url(#${chart.revealClipId})` : void 0}
    data-series={dataKey}
    data-slot="chart-area"
  >
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={fillPaint} stopOpacity={fillOpacity} />
          {fadesBottom ? <stop
    offset={bottomStart}
    stopColor={fillPaint}
    stopOpacity={fillOpacity}
  /> : null}
          <stop offset="1" stopColor={fillPaint} stopOpacity={bottomOpacity} />
        </linearGradient>
        {pattern ? <ChartPattern
    color={role ?? "chart-1"}
    id={`${id}-pattern`}
    preset={pattern}
  /> : null}
        {masked ? <>
            <EdgeFadeGradient
    id={`${id}-fade`}
    left={fade.left}
    right={fade.right}
  />
            <mask
    height={chart.height}
    id={`${id}-mask`}
    maskUnits="userSpaceOnUse"
    width={chart.innerWidth}
    x={0}
    y={-chart.margin.top}
  >
              <rect
    fill={`url(#${id}-fade)`}
    height={chart.height}
    width={chart.innerWidth}
    x={0}
    y={-chart.margin.top}
  />
            </mask>
          </> : null}
      </defs>
      <g mask={maskUrl}>
        {ditherOptions ? <>
            <clipPath id={`${id}-dither-clip`}>
              <path d={fillD} />
            </clipPath>
            <path
    d={fillD}
    data-mark="area"
    fill={fillPaint}
    fillOpacity={ditherOptions.tint ?? 0.1}
    stroke="none"
  />
            <path
    clipPath={`url(#${id}-dither-clip)`}
    d={ditherD}
    data-mark="area-dither"
    data-slot="chart-area-dither"
    fill={chartColorVar(ditherOptions.color ?? role, index)}
    shapeRendering="crispEdges"
  />
          </> : <path
    d={fillD}
    data-mark="area"
    fill={areaFill(fill, pattern, id)}
    stroke="none"
  />}
        {showLine ? <path
    d={lineD}
    data-mark="line"
    fill="none"
    stroke={linePaint}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={strokeWidth}
  /> : null}
        {showLine && tailD ? <path
    d={tailD}
    data-mark="line-tail"
    fill="none"
    stroke={linePaint}
    strokeDasharray={dashArray}
    strokeLinecap="round"
    strokeWidth={strokeWidth}
  /> : null}
        {highlight ? <g clipPath={`url(#${id}-highlight)`} data-slot="chart-highlight">
            <clipPath id={`${id}-highlight`}>
              <rect
    height={chart.height}
    width={highlight.width}
    x={highlight.x}
    y={-chart.margin.top}
  />
            </clipPath>
            <path
    d={lineD}
    fill="none"
    stroke={linePaint}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={strokeWidth + 1.5}
  />
            {tailD ? <path
    d={tailD}
    fill="none"
    stroke={linePaint}
    strokeDasharray={dashArray}
    strokeLinecap="round"
    strokeWidth={strokeWidth + 1.5}
  /> : null}
          </g> : null}
        {showMarkers ? <SeriesMarkers
    color={strokeColor ?? role}
    index={index}
    markerStyle={markers}
    points={points}
  /> : null}
      </g>
      {labelIndexes.length > 0 ? <g
    data-slot="chart-value-labels"
    mask={fadeValueLabels ? maskUrl : void 0}
  >
          {labelIndexes.map((i) => {
    const p = points[i];
    const v = chart.valueOf(dataKey, i);
    if (!p?.defined || v === null) {
      return null;
    }
    return <text
      className="font-medium text-xs tabular-nums"
      fill={labelPaint}
      key={`${dataKey}-${chart.xValues[i]?.toString() ?? i}`}
      paintOrder="stroke"
      stroke={CHART_CHROME.surface}
      strokeWidth={3}
      textAnchor="middle"
      x={p.x}
      y={p.y - LABEL_OFFSET}
    >
                {formatLabel(v)}
              </text>;
  })}
        </g> : null}
    </g>;
}
const Area = withChartRole(AreaImpl, { series: "area" });
function PatternAreaImpl({
  dataKey,
  yAxisId = "left",
  pattern = "diagonal-up",
  color,
  curve,
  fillOpacity = 1,
  fadeBottom = 0,
  fadeEdges
}) {
  const chart = useChart();
  const id = useChartId("pattern-area");
  const series = chart.seriesFor(dataKey);
  const points = useSeriesPoints(dataKey, { yAxisId });
  const fade = resolveFadeEdges(fadeEdges);
  const d = areaPath(points, resolveCurve(curve), true);
  const bottom = 1 - Math.min(100, Math.max(0, fadeBottom)) / 100;
  return <g clipPath={`url(#${chart.revealClipId})`} data-slot="chart-pattern-area">
      <defs>
        <ChartPattern
    color={color ?? series?.color ?? "chart-1"}
    id={`${id}-pattern`}
    preset={pattern}
  />
        <EdgeFadeGradient
    id={`${id}-mask-fill`}
    left={fade.left}
    right={fade.right}
  />
        <linearGradient id={`${id}-mask-bottom`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity={1} />
          <stop offset={bottom} stopColor="white" stopOpacity={1} />
          <stop offset="1" stopColor="white" stopOpacity={fadeBottom ? 0 : 1} />
        </linearGradient>
        <mask id={`${id}-mask`}>
          <rect
    fill={`url(#${id}-mask-fill)`}
    height={chart.innerHeight}
    width={chart.innerWidth}
  />
        </mask>
        <mask id={`${id}-mask2`}>
          <rect
    fill={`url(#${id}-mask-bottom)`}
    height={chart.innerHeight}
    width={chart.innerWidth}
  />
        </mask>
      </defs>
      <g mask={`url(#${id}-mask)`}>
        <path
    d={d}
    data-mark="area"
    fill={chartPatternFill(`${id}-pattern`)}
    mask={`url(#${id}-mask2)`}
    opacity={fillOpacity}
  />
      </g>
    </g>;
}
const PatternArea = withChartRole(PatternAreaImpl, {});
var stdin_default = AreaChart;
export {
  Area,
  AreaChart,
  PatternArea,
  stdin_default as default
};
