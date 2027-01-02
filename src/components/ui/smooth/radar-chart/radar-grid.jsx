import React from "react";
"use client";
import {
  CHART_CHROME,
  chartColorVar
} from "../chart";
import { polarPoint } from "../polar-chart";
import { useRadar } from "./radar-context";
function RadarGrid({
  showLabels = true,
  shape = "circle",
  stroke,
  className
}) {
  const radar = useRadar();
  if (radar.radius <= 0) {
    return null;
  }
  const paint = stroke ? chartColorVar(stroke) : CHART_CHROME.grid;
  const scale = radar.revealProgress;
  const levels = Array.from(
    { length: radar.levels },
    (_, i) => (i + 1) / radar.levels
  );
  return <g data-slot="chart-radar-grid" className={className}>
      {levels.map((fraction) => {
    const r = radar.radius * fraction * scale;
    if (shape === "polygon" && radar.metrics.length >= 3) {
      const points = radar.metrics.map((_, i) => {
        const p = polarPoint(radar.angleFor(i), r);
        return `${p.x},${p.y}`;
      }).join(" ");
      return <polygon
        key={fraction}
        data-mark="radar-level"
        points={points}
        fill="none"
        stroke={paint}
        strokeWidth={1}
      />;
    }
    return <circle
      key={fraction}
      data-mark="radar-level"
      r={r}
      fill="none"
      stroke={paint}
      strokeWidth={1}
      strokeDasharray={fraction < 1 ? "4 4" : void 0}
    />;
  })}
      {showLabels ? levels.map((fraction) => <text
    key={`label-${fraction}`}
    x={4}
    y={-radar.radius * fraction * scale}
    dominantBaseline="middle"
    fontSize={10}
    className="tabular-nums"
    fill={CHART_CHROME.label}
    opacity={scale}
  >
              {radar.format.tick(radar.maxValue * fraction)}
            </text>) : null}
    </g>;
}
export {
  RadarGrid
};
