import React from "react";
"use client";
import {
  CHART_CHROME,
  estimateLabelWidth
} from "../chart";
import {
  polarPoint,
  polarTextAnchor
} from "../polar-chart";
import { useRadar } from "./radar-context";
function RadarLabels({
  offset = 24,
  fontSize = 11,
  interactive = false,
  className
}) {
  const radar = useRadar();
  return <g
    data-slot="chart-radar-labels"
    className={className}
    opacity={radar.revealProgress}
  >
      {radar.metrics.map((metric, i) => {
    const angle = radar.angleFor(i);
    const p = polarPoint(angle, radar.radius + offset);
    const sin = Math.sin(angle);
    const anchor = polarTextAnchor(sin, 0.2);
    const halfWidth = (radar.width ?? Number.POSITIVE_INFINITY) / 2;
    const labelWidth = estimateLabelWidth(metric.label, fontSize) + 4;
    const edge = Math.max(0, halfWidth - labelWidth);
    const x = anchor === "middle" ? p.x : Math.sign(p.x) * Math.min(Math.abs(p.x), edge);
    const active = radar.activeMetric === i;
    return <text
      key={metric.key}
      data-mark="radar-label"
      x={x}
      y={p.y}
      textAnchor={anchor}
      dominantBaseline="middle"
      fontSize={fontSize}
      fontWeight={active ? 600 : void 0}
      fill={active ? CHART_CHROME.foreground : CHART_CHROME.label}
      onPointerEnter={interactive && radar.interactive ? () => radar.setActiveMetric(i) : void 0}
      onPointerLeave={interactive && radar.interactive ? () => radar.setActiveMetric(null) : void 0}
    >
            {metric.label}
          </text>;
  })}
    </g>;
}
export {
  RadarLabels
};
