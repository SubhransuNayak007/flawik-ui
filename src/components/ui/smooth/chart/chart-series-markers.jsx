import React from "react";
"use client";
import { CHART_CHROME, chartColorVar } from "./chart-colors";
function SeriesMarkers({
  points,
  color,
  index = 0,
  markerStyle: style = {}
}) {
  const { radius = 3, shape = "ring", strokeWidth = 1.5 } = style;
  const paint = chartColorVar(style.color ?? color, index);
  return <g data-slot="chart-series-markers">
      {points.map(
    (p, i) => p.defined && Number.isFinite(p.x) && Number.isFinite(p.y) ? <circle
      key={i}
      data-mark="marker"
      cx={p.x}
      cy={p.y}
      r={radius}
      fill={shape === "ring" ? CHART_CHROME.surface : paint}
      stroke={paint}
      strokeWidth={shape === "ring" ? strokeWidth : 0}
    /> : null
  )}
    </g>;
}
export {
  SeriesMarkers
};
