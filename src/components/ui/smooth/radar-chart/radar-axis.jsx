import React from "react";
"use client";
import {
  CHART_CHROME,
  chartColorVar
} from "../chart";
import { polarPoint } from "../polar-chart";
import { useRadar } from "./radar-context";
function RadarAxis({ stroke, className }) {
  const radar = useRadar();
  const paint = stroke ? chartColorVar(stroke) : CHART_CHROME.grid;
  return <g data-slot="chart-radar-axis" className={className}>
      {radar.metrics.map((metric, i) => {
    const end = polarPoint(
      radar.angleFor(i),
      radar.radius * radar.revealProgress
    );
    const active = radar.activeMetric === i;
    return <line
      key={metric.key}
      data-mark="radar-axis"
      x1={0}
      y1={0}
      x2={end.x}
      y2={end.y}
      stroke={active ? CHART_CHROME.crosshair : paint}
      strokeWidth={1}
    />;
  })}
    </g>;
}
export {
  RadarAxis
};
