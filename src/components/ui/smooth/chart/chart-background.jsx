import React from "react";
"use client";
import {
  FadeMask,
  fadeInStyle,
  hasFade,
  useRevealed
} from "./chart-annotation-shared";
import { useChart, withChartRole } from "./chart-context";
import {
  ChartPattern,
  chartPatternFill,
  useChartId
} from "./chart-patterns";
const DEFAULT_STRENGTH = 0.35;
function ChartBackgroundImpl({
  pattern = "diagonal-up",
  color,
  scale = 1,
  strokeWidth = 1,
  tileBackground,
  showFill = true,
  opacity = 1,
  fadeHorizontal = true,
  fadeVertical = true,
  fadeHorizontalLength = 10,
  fadeVerticalLength = 10,
  className
}) {
  const chart = useChart();
  const id = useChartId("background");
  const revealed = useRevealed(chart);
  if (pattern === "none" || !showFill || chart.innerWidth <= 0 || chart.innerHeight <= 0) {
    return null;
  }
  const { innerWidth: w, innerHeight: h } = chart;
  const clamp = (n) => Math.min(45, Math.max(0, n)) / 100;
  const hFade = {
    end: fadeHorizontal ? clamp(fadeHorizontalLength) : 0,
    start: fadeHorizontal ? clamp(fadeHorizontalLength) : 0
  };
  const vFade = {
    end: fadeVertical ? clamp(fadeVerticalLength) : 0,
    start: fadeVertical ? clamp(fadeVerticalLength) : 0
  };
  return <g
    data-slot="chart-background"
    className={className}
    pointerEvents="none"
    style={{ ...fadeInStyle(chart, revealed) }}
  >
      <defs>
        <ChartPattern
    id={`${id}-pattern`}
    preset={pattern}
    color={color ?? "comparison"}
    scale={scale}
    strokeWidth={strokeWidth}
    opacity={color ? opacity : opacity * DEFAULT_STRENGTH}
    tileBackground={tileBackground}
  />
        {hasFade(hFade) && <FadeMask
    id={`${id}-h`}
    x={0}
    y={0}
    width={w}
    height={h}
    direction="horizontal"
    fade={hFade}
  />}
        {hasFade(vFade) && <FadeMask
    id={`${id}-v`}
    x={0}
    y={0}
    width={w}
    height={h}
    direction="vertical"
    fade={vFade}
  />}
      </defs>
      <g mask={hasFade(hFade) ? `url(#${id}-h)` : void 0}>
        <g mask={hasFade(vFade) ? `url(#${id}-v)` : void 0}>
          <rect
    data-mark="background"
    x={0}
    y={0}
    width={w}
    height={h}
    fill={chartPatternFill(`${id}-pattern`)}
  />
        </g>
      </g>
    </g>;
}
const ChartBackground = withChartRole(ChartBackgroundImpl, {});
export {
  ChartBackground
};
