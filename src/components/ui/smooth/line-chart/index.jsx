import React from "react";
"use client";
import {
  areaPath,
  CartesianChart,
  chartColorVar,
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
function LineChart(props) {
  return <CartesianChart
    {...props}
    options={{ name: "line-chart", skeleton: "line" }}
  />;
}
function LineImpl({
  dataKey,
  yAxisId = "left",
  color,
  strokeGradient,
  strokeWidth = 2,
  curve,
  strokeDasharray,
  dashFromIndex,
  dashArray = "4 4",
  connectNulls = true,
  animate = true,
  fadeEdges,
  glow = false,
  fill,
  showHighlight = true,
  showMarkers = false,
  markers,
  className
}) {
  const chart = useChart();
  const id = useChartId("line");
  const series = chart.seriesFor(dataKey);
  const role = color ?? series?.color;
  const index = series?.index ?? 0;
  const points = useSeriesPoints(dataKey, { yAxisId });
  const curveFn = resolveCurve(curve);
  const fade = resolveFadeEdges(fadeEdges);
  const highlight = showHighlight ? highlightWindow(points, chart.activeIndex) : null;
  const dashed = dashFromIndex !== void 0;
  const solidPoints = dashed ? points.slice(0, dashFromIndex + 1) : points;
  const tailPoints = dashed ? points.slice(dashFromIndex) : [];
  const d = linePath(solidPoints, curveFn, connectNulls);
  const tail = tailPoints.length > 1 ? linePath(tailPoints, curveFn, connectNulls) : "";
  const paint = strokeGradient ? `url(#${id}-gradient)` : chartColorVar(role, index);
  const masked = fade.left > 0 || fade.right > 0;
  return <g
    className={className}
    clipPath={animate ? `url(#${chart.revealClipId})` : void 0}
    data-series={dataKey}
    data-slot="chart-line"
  >
      <defs>
        {strokeGradient ? <linearGradient id={`${id}-gradient`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={chartColorVar(strokeGradient[0])} />
            <stop offset="1" stopColor={chartColorVar(strokeGradient[1])} />
          </linearGradient> : null}
        {masked ? <>
            <linearGradient id={`${id}-fade`} x1="0" x2="1" y1="0" y2="0">
              <stop
    offset="0"
    stopColor="white"
    stopOpacity={fade.left ? 0 : 1}
  />
              <stop
    offset={fade.left / 100}
    stopColor="white"
    stopOpacity={1}
  />
              <stop
    offset={1 - fade.right / 100}
    stopColor="white"
    stopOpacity={1}
  />
              <stop
    offset="1"
    stopColor="white"
    stopOpacity={fade.right ? 0 : 1}
  />
            </linearGradient>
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
        {glow ? <filter
    height="200%"
    id={`${id}-glow`}
    width="120%"
    x="-10%"
    y="-50%"
  >
            <feGaussianBlur stdDeviation={strokeWidth * 2} />
          </filter> : null}
      </defs>
      <g mask={masked ? `url(#${id}-mask)` : void 0}>
        {fill ? <path
    d={areaPath(points, curveFn, connectNulls)}
    data-mark="area"
    fill={fill}
    stroke="none"
  /> : null}
        {glow ? <path
    d={d}
    fill="none"
    filter={`url(#${id}-glow)`}
    opacity={0.45}
    stroke={paint}
    strokeWidth={strokeWidth * 2}
  /> : null}
        <path
    d={d}
    data-mark="line"
    fill="none"
    stroke={paint}
    strokeDasharray={strokeDasharray}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={strokeWidth}
  />
        {tail ? <path
    d={tail}
    data-mark="line-tail"
    fill="none"
    stroke={paint}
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
    d={d}
    fill="none"
    stroke={paint}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={strokeWidth + 1.5}
  />
            {tail ? <path
    d={tail}
    fill="none"
    stroke={paint}
    strokeDasharray={dashArray}
    strokeLinecap="round"
    strokeWidth={strokeWidth + 1.5}
  /> : null}
          </g> : null}
        {showMarkers ? <SeriesMarkers
    color={role}
    index={index}
    markerStyle={markers}
    points={points}
  /> : null}
      </g>
    </g>;
}
const Line = withChartRole(LineImpl, {
  series: "line",
  stackable: false
});
var stdin_default = LineChart;
export {
  Line,
  LineChart,
  stdin_default as default
};
