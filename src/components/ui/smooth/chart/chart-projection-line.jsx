import React from "react";
"use client";
import {
  categoryPixelOf,
  FadeMask,
  xValueToNumber
} from "./chart-annotation-shared";
import { CHART_CHROME, chartColorVar } from "./chart-colors";
import { useChart, withChartRole } from "./chart-context";
import {
  ChartPattern,
  chartPatternFill,
  useChartId
} from "./chart-patterns";
import { leastSquares } from "./chart-trend-line";
function num(raw) {
  if (raw === null || raw === void 0 || raw === "") {
    return null;
  }
  const n = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(n) ? n : null;
}
function buildProjectionPath({
  sourceData,
  seriesKey,
  xDataKey = "date",
  mode,
  autoMethod = "linearRegression",
  pathDensity = "endpoints",
  horizonPoints = 6,
  endValue,
  points,
  startIndex
}) {
  let anchor = startIndex ?? -1;
  if (startIndex === void 0) {
    for (let i = sourceData.length - 1; i >= 0; i -= 1) {
      if (num(sourceData[i]?.[seriesKey]) !== null) {
        anchor = i;
        break;
      }
    }
  }
  const row = sourceData[anchor];
  const anchorValue = row ? num(row[seriesKey]) : null;
  if (!row || anchorValue === null) {
    return [];
  }
  const anchorX = row[xDataKey];
  const anchorPoint = { date: anchorX, value: anchorValue };
  if (mode === "manual") {
    return [anchorPoint, ...points ?? []];
  }
  const isDate = anchorX instanceof Date;
  const x0 = xValueToNumber(anchorX);
  const prev = sourceData[anchor - 1];
  const step = prev ? x0 - xValueToNumber(prev[xDataKey]) : 1;
  const steps = Math.max(1, Math.floor(horizonPoints));
  let perStep = 0;
  if (mode === "target") {
    perStep = ((endValue ?? anchorValue) - anchorValue) / steps;
  } else if (autoMethod === "lastSegment") {
    const prevValue = prev ? num(prev[seriesKey]) : null;
    perStep = prevValue === null ? 0 : anchorValue - prevValue;
  } else {
    const fit = leastSquares(
      sourceData.slice(0, anchor + 1).map((r, i) => ({ x: i, y: num(r[seriesKey]) ?? Number.NaN }))
    );
    perStep = fit?.slope ?? 0;
  }
  const make = (k) => {
    const x = x0 + step * k;
    return { date: isDate ? new Date(x) : x, value: anchorValue + perStep * k };
  };
  if (pathDensity === "endpoints") {
    return [anchorPoint, make(steps)];
  }
  return [anchorPoint, ...Array.from({ length: steps }, (_, k) => make(k + 1))];
}
function projectionXDomain(sourceData, projection, xDataKey = "date") {
  const values = [
    ...sourceData.map((r) => r[xDataKey]),
    ...projection.map((p) => p.date)
  ];
  const numbers = values.map(xValueToNumber).filter(Number.isFinite);
  if (numbers.length === 0) {
    return;
  }
  const lo = Math.min(...numbers);
  const hi = Math.max(...numbers);
  const isDate = values.some((v) => v instanceof Date);
  return isDate ? [new Date(lo), new Date(hi)] : [lo, hi];
}
const AREA_OPACITY = {
  gradient: 0.3,
  none: 0,
  pattern: 0.5,
  solid: 0.12
};
function ChartProjectionLineImpl({
  data,
  yAxisId = "left",
  stroke = "chart-3",
  strokeStyle = "solid",
  gradientStart,
  gradientEnd = "chart-5",
  strokeWidth = 2,
  curveKind = "linear",
  strokeDasharray = "6 4",
  strokeOpacity = 1,
  showEndMarker = true,
  endpointRadius = 5,
  endMarkerFill,
  showEndLabel = false,
  formatEndLabel,
  endLabelColor,
  areaFill = "none",
  areaColor,
  areaOpacity,
  areaFadeBottom,
  areaPattern = "diagonal-up",
  areaPatternScale = 1.5,
  areaPatternTint = 0,
  target,
  targetStroke = "comparison",
  targetDasharray = "4 4",
  targetStrokeOpacity = 0.6,
  showTargetMarker = true,
  showGuides = false,
  guideStroke = "comparison",
  guideStrokeOpacity = 0.35,
  className
}) {
  const chart = useChart();
  const id = useChartId("projection");
  if (chart.orientation !== "vertical") {
    return null;
  }
  const scale = chart.valueScale(yAxisId);
  const pts = data.map((p) => ({
    value: p.value,
    x: categoryPixelOf(chart, p.date),
    y: scale(p.value)
  })).filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  if (pts.length < 2) {
    return null;
  }
  const endRole = strokeStyle === "gradient" ? gradientEnd : stroke;
  const segments = pts.slice(1).map((p, i) => {
    const a = pts[i];
    if (curveKind === "bezier") {
      const mid = (p.x - a.x) / 2;
      return `C${a.x + mid},${a.y} ${p.x - mid},${p.y} ${p.x},${p.y}`;
    }
    return `L${p.x},${p.y}`;
  });
  const d = `M${pts[0].x},${pts[0].y} ${segments.join(" ")}`;
  const [first] = pts;
  const last = pts.at(-1) ?? first;
  const [lo, hi] = scale.domain();
  const baseline = scale(Math.max(lo, Math.min(0, hi)));
  const areaD = `${d} L${last.x},${baseline} L${first.x},${baseline} Z`;
  const resolvedAreaOpacity = areaOpacity ?? AREA_OPACITY[areaFill];
  const fadeBottom = Math.min(
    100,
    Math.max(0, areaFadeBottom ?? (areaFill === "gradient" ? 100 : 0))
  ) / 100;
  const areaRole = areaColor ?? endRole;
  const top = Math.min(...pts.map((p) => p.y));
  const linePaint = strokeStyle === "gradient" ? `url(#${id}-stroke)` : chartColorVar(stroke);
  let crossing = null;
  if (target !== void 0) {
    for (let i = 1; i < pts.length && !crossing; i += 1) {
      const a = pts[i - 1];
      const b = pts[i];
      if ((a.value - target) * (b.value - target) <= 0 && a.value !== b.value) {
        const t = (target - a.value) / (b.value - a.value);
        crossing = { x: a.x + (b.x - a.x) * t, y: scale(target) };
      }
    }
  }
  const targetY = target === void 0 ? Number.NaN : scale(target);
  const label = formatEndLabel ? formatEndLabel(last.value) : chart.format.value(last.value);
  const markerFill = endMarkerFill === "none" ? CHART_CHROME.surface : chartColorVar(endMarkerFill ?? endRole);
  return <g
    data-slot="chart-projection-line"
    className={className}
    pointerEvents="none"
    clipPath={`url(#${chart.plotClipId})`}
  >
      <defs>
        {strokeStyle === "gradient" && <linearGradient
    id={`${id}-stroke`}
    gradientUnits="userSpaceOnUse"
    x1={first.x}
    x2={last.x}
    y1={0}
    y2={0}
  >
            <stop
    offset="0"
    stopColor={chartColorVar(gradientStart ?? stroke)}
  />
            <stop offset="1" stopColor={chartColorVar(gradientEnd)} />
          </linearGradient>}
        {(areaFill === "gradient" || areaFill === "pattern" && areaPatternTint > 0) && <linearGradient
    id={`${id}-area`}
    gradientUnits="userSpaceOnUse"
    x1={0}
    x2={0}
    y1={top}
    y2={baseline}
  >
            <stop
    offset="0"
    stopColor={chartColorVar(areaRole)}
    stopOpacity={areaFill === "gradient" ? resolvedAreaOpacity : areaPatternTint}
  />
            <stop
    offset="1"
    stopColor={chartColorVar(areaRole)}
    stopOpacity={0}
  />
          </linearGradient>}
        {areaFill === "pattern" && <ChartPattern
    id={`${id}-pattern`}
    preset={areaPattern}
    color={areaRole}
    scale={areaPatternScale}
    opacity={resolvedAreaOpacity}
  />}
        {areaFill !== "none" && fadeBottom > 0 && <FadeMask
    id={`${id}-fade`}
    x={first.x - 1}
    y={top}
    width={last.x - first.x + 2}
    height={Math.max(1, baseline - top)}
    direction="vertical"
    fade={{ end: fadeBottom, start: 0 }}
  />}
      </defs>
      {areaFill !== "none" && <g mask={fadeBottom > 0 ? `url(#${id}-fade)` : void 0}>
          {areaFill === "solid" && <path
    data-mark="projection-area"
    d={areaD}
    fill={chartColorVar(areaRole)}
    fillOpacity={resolvedAreaOpacity}
  />}
          {areaFill === "gradient" && <path
    data-mark="projection-area"
    d={areaD}
    fill={`url(#${id}-area)`}
  />}
          {areaFill === "pattern" && <>
              {areaPatternTint > 0 && <path d={areaD} fill={`url(#${id}-area)`} />}
              <path
    data-mark="projection-area"
    d={areaD}
    fill={chartPatternFill(`${id}-pattern`)}
  />
            </>}
        </g>}
      {target !== void 0 && Number.isFinite(targetY) && <line
    data-mark="projection-target"
    x1={0}
    x2={chart.innerWidth}
    y1={targetY}
    y2={targetY}
    stroke={chartColorVar(targetStroke)}
    strokeOpacity={targetStrokeOpacity}
    strokeDasharray={targetDasharray}
  />}
      {showGuides ? [first, crossing].filter((p) => p !== null).map((p, i) => <line
    key={i}
    data-mark="projection-guide"
    x1={p.x}
    x2={p.x}
    y1={p.y}
    y2={chart.innerHeight}
    stroke={chartColorVar(guideStroke)}
    strokeOpacity={guideStrokeOpacity}
    strokeDasharray="4 4"
  />) : null}
      <path
    data-mark="projection-line"
    d={d}
    fill="none"
    stroke={linePaint}
    strokeWidth={strokeWidth}
    strokeOpacity={strokeOpacity}
    strokeDasharray={strokeDasharray === "none" ? void 0 : strokeDasharray}
    strokeLinecap="round"
  />
      {crossing && showTargetMarker ? <g data-mark="projection-target-marker">
          <circle
    cx={crossing.x}
    cy={crossing.y}
    r={endpointRadius * 2}
    fill={chartColorVar(endRole)}
    opacity={0.16}
  />
          <circle
    cx={crossing.x}
    cy={crossing.y}
    r={endpointRadius}
    fill={CHART_CHROME.surface}
    stroke={chartColorVar(endRole)}
    strokeWidth={2}
  />
        </g> : null}
      {showEndMarker ? <circle
    data-mark="projection-end"
    cx={last.x}
    cy={last.y}
    r={endpointRadius}
    fill={markerFill}
    stroke={chartColorVar(endRole)}
    strokeWidth={endMarkerFill === "none" ? 2 : 0}
  /> : null}
      {showEndLabel ? <text
    data-mark="projection-end-label"
    x={last.x}
    y={last.y - endpointRadius - 6}
    textAnchor="end"
    fill={chartColorVar(endLabelColor ?? endRole)}
    className="font-medium font-sans text-xs tabular-nums"
  >
          {label}
        </text> : null}
    </g>;
}
const ChartProjectionLine = withChartRole(ChartProjectionLineImpl, {});
export {
  ChartProjectionLine,
  buildProjectionPath,
  projectionXDomain
};
