import React from "react";
"use client";
import { area as d3Area } from "d3-shape";
import { fadeInStyle, useRevealed } from "./chart-annotation-shared";
import { chartColorVar } from "./chart-colors";
import { useChart, withChartRole } from "./chart-context";
import { resolveCurve } from "./chart-curves";
import { useChartId } from "./chart-patterns";
import { useSeriesPoints } from "./use-chart-series-points";
function LineBackdropImpl({
  dataKey,
  yAxisId = "left",
  side = "above",
  curve,
  animate = true,
  stops,
  center = { x: 0.5, y: 1 },
  radius = { x: 0.75, y: 1 },
  opacity = 1,
  children,
  className
}) {
  const chart = useChart();
  const id = useChartId("line-backdrop");
  const revealed = useRevealed(chart);
  const tweened = useSeriesPoints(dataKey, { yAxisId });
  const series = chart.seriesFor(dataKey);
  const role = series?.color ?? "chart-1";
  const { innerWidth: w, innerHeight: h } = chart;
  const points = animate ? tweened : chart.data.map((_, i) => {
    const v = chart.valueOf(dataKey, i);
    const p = chart.toPixel(i, v ?? 0, yAxisId);
    return { defined: v !== null, x: p.x, y: p.y, y0: p.y };
  });
  const edge = side === "above" ? 0 : h;
  const d = d3Area().defined((p) => p.defined && Number.isFinite(p.x) && Number.isFinite(p.y)).x((p) => p.x).y0(() => edge).y1((p) => p.y).curve(resolveCurve(curve))(points.filter((p) => p.defined)) ?? "";
  if (!d || chart.orientation !== "vertical") {
    return null;
  }
  const resolvedStops = stops ?? [
    { color: role, offset: 0, opacity: 0.35 },
    { color: role, offset: 1, opacity: 0 }
  ];
  const cx = center.x * w;
  const cy = center.y * h;
  return <g
    data-slot="chart-line-backdrop"
    data-series={dataKey}
    className={className}
    pointerEvents="none"
    opacity={opacity}
    style={{ ...fadeInStyle(chart, revealed) }}
  >
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={d} />
        </clipPath>
        {!children && <radialGradient
    id={`${id}-gradient`}
    gradientUnits="userSpaceOnUse"
    cx={0}
    cy={0}
    r={1}
    gradientTransform={`translate(${cx} ${cy}) scale(${Math.max(1e-3, radius.x * w)} ${Math.max(1e-3, radius.y * h)})`}
  >
            {resolvedStops.map((stop, i) => <stop
    key={i}
    offset={stop.offset}
    stopColor={chartColorVar(stop.color)}
    stopOpacity={stop.opacity ?? 1}
  />)}
          </radialGradient>}
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        {children ?? <rect
    data-mark="line-backdrop"
    x={0}
    y={0}
    width={w}
    height={h}
    fill={`url(#${id}-gradient)`}
  />}
      </g>
    </g>;
}
const LineBackdrop = withChartRole(LineBackdropImpl, {});
export {
  LineBackdrop
};
