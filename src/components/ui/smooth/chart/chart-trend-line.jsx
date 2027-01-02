import React from "react";
"use client";
import {
  FadeMask,
  fadeInStyle,
  isContinuous,
  useRevealed,
  xValueToNumber
} from "./chart-annotation-shared";
import { chartColorVar } from "./chart-colors";
import { useChart, withChartRole } from "./chart-context";
import { useTweenedNumbers } from "./chart-motion";
import { useChartId } from "./chart-patterns";
function leastSquares(points) {
  const usable = points.filter(
    (p) => Number.isFinite(p.x) && Number.isFinite(p.y)
  );
  const n = usable.length;
  if (n < 2) {
    return null;
  }
  let sx = 0;
  let sy = 0;
  for (const p of usable) {
    sx += p.x;
    sy += p.y;
  }
  const mx = sx / n;
  const my = sy / n;
  let sxy = 0;
  let sxx = 0;
  for (const p of usable) {
    sxy += (p.x - mx) * (p.y - my);
    sxx += (p.x - mx) * (p.x - mx);
  }
  if (sxx === 0) {
    return null;
  }
  const slope = sxy / sxx;
  return { intercept: my - slope * mx, slope };
}
function ChartTrendLineImpl({
  dataKey,
  stroke,
  strokeWidth = 2,
  strokeStyle = "dashed",
  strokeDasharray = "6 4",
  gradientStart,
  gradientEnd = "chart-5",
  fadeEdges = false,
  fadeEdgesLength = 15,
  opacity = 1,
  yAxisId = "left",
  animate = true,
  className
}) {
  const chart = useChart();
  const id = useChartId("trend-line");
  const revealed = useRevealed(chart);
  const series = chart.seriesFor(dataKey);
  const role = stroke ?? series?.color;
  const index = series?.index ?? 0;
  const continuous = isContinuous(chart);
  const xs = chart.xValues.map((x, i) => continuous ? xValueToNumber(x) : i);
  const points = xs.map((x, i) => ({
    x,
    y: chart.valueOf(dataKey, i) ?? Number.NaN
  }));
  const fit = leastSquares(points);
  const definedRows = xs.map((x, i) => Number.isFinite(x) ? i : -1).filter((i) => i !== -1);
  const [first] = definedRows;
  const last = definedRows.at(-1);
  const target = fit && first !== void 0 && last !== void 0 ? [
    fit.slope * xs[first] + fit.intercept,
    fit.slope * xs[last] + fit.intercept
  ] : [Number.NaN, Number.NaN];
  const tweened = useTweenedNumbers(
    target,
    animate ? chart.motion.replace : { ...chart.motion.replace, duration: 0 }
  );
  if (!fit || first === void 0 || last === void 0 || first === last) {
    return null;
  }
  const a = chart.toPixel(first, tweened[0] ?? target[0], yAxisId);
  const b = chart.toPixel(last, tweened[1] ?? target[1], yAxisId);
  if (![a.x, a.y, b.x, b.y].every(Number.isFinite)) {
    return null;
  }
  const fadeSize = Math.min(50, Math.max(0, fadeEdgesLength)) / 100;
  const fade = {
    end: fadeEdges === true || fadeEdges === "right" ? fadeSize : 0,
    start: fadeEdges === true || fadeEdges === "left" ? fadeSize : 0
  };
  const masked = fade.start > 0 || fade.end > 0;
  const paint = strokeStyle === "gradient" ? `url(#${id}-gradient)` : chartColorVar(role, index);
  const pad = strokeWidth * 2;
  const box = {
    height: Math.abs(b.y - a.y) + pad * 2,
    width: Math.abs(b.x - a.x) + pad * 2,
    x: Math.min(a.x, b.x) - pad,
    y: Math.min(a.y, b.y) - pad
  };
  return <g
    data-slot="chart-trend-line"
    data-series={dataKey}
    className={className}
    pointerEvents="none"
    clipPath={`url(#${chart.plotClipId})`}
    style={{ ...animate ? fadeInStyle(chart, revealed) : void 0 }}
  >
      <defs>
        {strokeStyle === "gradient" && <linearGradient
    id={`${id}-gradient`}
    gradientUnits="userSpaceOnUse"
    x1={a.x}
    y1={a.y}
    x2={b.x}
    y2={b.y}
  >
            <stop
    offset="0"
    stopColor={chartColorVar(gradientStart ?? role, index)}
  />
            <stop offset="1" stopColor={chartColorVar(gradientEnd)} />
          </linearGradient>}
        {masked ? <FadeMask
    id={`${id}-fade`}
    {...box}
    direction="custom"
    x1={a.x}
    y1={a.y}
    x2={b.x}
    y2={b.y}
    fade={fade}
  /> : null}
      </defs>
      <line
    data-mark="trend-line"
    data-slope={fit.slope}
    x1={a.x}
    y1={a.y}
    x2={b.x}
    y2={b.y}
    stroke={paint}
    strokeWidth={strokeWidth}
    strokeOpacity={opacity}
    strokeLinecap="round"
    strokeDasharray={strokeStyle === "dashed" ? strokeDasharray : void 0}
    mask={masked ? `url(#${id}-fade)` : void 0}
  />
    </g>;
}
const ChartTrendLine = withChartRole(ChartTrendLineImpl, {});
export {
  ChartTrendLine,
  leastSquares
};
