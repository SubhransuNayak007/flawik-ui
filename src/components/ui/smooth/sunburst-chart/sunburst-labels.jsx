import React from "react";
"use client";
import {
  CHART_CHROME,
  chartColorVar
} from "../chart";
import { polarPoint } from "../polar-chart";
import { useSunburst } from "./sunburst-context";
function segmentInk(role, index, relativeDepth) {
  const opacity = Math.max(0.4, 1 - 0.18 * (Math.max(1, relativeDepth) - 1));
  const percent = Math.round(opacity * 100);
  const surface = `color-mix(in oklab, ${chartColorVar(role, index)} ${percent}%, ${CHART_CHROME.surface})`;
  return `oklch(from ${surface} clamp(0.18, (0.6 - l) * 1000, 0.99) 0 0)`;
}
function SunburstLabels({
  fontSize = 11,
  fill,
  plate = false,
  stroke,
  strokeWidth = 0,
  className
}) {
  const sun = useSunburst();
  return <g
    data-slot="chart-sunburst-labels"
    className={className}
    pointerEvents="none"
  >
      {sun.arcs.map((arc, i) => {
    const g = sun.drawn[i];
    if (!g?.visible) {
      return null;
    }
    const mid = (g.innerRadius + g.outerRadius) / 2;
    const span = (g.endAngle - g.startAngle) * mid;
    const textWidth = arc.name.length * fontSize * 0.58;
    if (span < textWidth + 6 || g.outerRadius - g.innerRadius < fontSize + 4) {
      return null;
    }
    const p = polarPoint((g.startAngle + g.endAngle) / 2, mid);
    const halo = stroke ? chartColorVar(stroke) : CHART_CHROME.surface;
    let ink = segmentInk(sun.colorFor(i), arc.branchIndex, g.relativeDepth);
    if (fill) {
      ink = chartColorVar(fill);
    } else if (plate) {
      ink = CHART_CHROME.foreground;
    }
    const faded = sun.hoveredIndex !== null && !sun.hoverPath.has(arc.id);
    let opacity = 0;
    if (g.reveal >= 1) {
      opacity = faded ? 0.4 : 1;
    }
    const plateWidth = textWidth + 8;
    const plateHeight = fontSize + 6;
    return <g key={arc.id} opacity={opacity}>
            {plate ? <rect
      data-mark="sunburst-label-plate"
      fill={CHART_CHROME.surface}
      fillOpacity={0.88}
      height={plateHeight}
      rx={plateHeight / 2}
      width={plateWidth}
      x={p.x - plateWidth / 2}
      y={p.y - plateHeight / 2}
    /> : null}
            <text
      data-mark="sunburst-label"
      x={p.x}
      y={p.y}
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={fontSize}
      style={{ fill: ink }}
      className="font-medium"
      stroke={strokeWidth > 0 ? halo : void 0}
      strokeWidth={strokeWidth > 0 ? strokeWidth : void 0}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
              {arc.name}
            </text>
          </g>;
  })}
    </g>;
}
export {
  SunburstLabels
};
