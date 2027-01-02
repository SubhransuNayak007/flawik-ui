"use client";
import {
  CHART_CHROME,
  chartColorVar,
  useInView
} from "../chart";
import {
  createRadialScale,
  DEG,
  PolarDitherPattern,
  polarToCartesian,
  radialNumberAt,
  radialWedgePath,
  resolvePolarDither
} from "../polar-chart";
import { areaRadial, lineRadial } from "d3-shape";
import { motion, useReducedMotion } from "framer-motion";
import * as React from "react";
import { EASE_OUT } from "../../smooth-lib/animation";
import {
  seriesOpacity,
  useRadialChart,
  withRadialPart
} from "./radial-context";
import { RADIAL_DITHER_DEFAULTS } from "./radial-dither";
import { RadialRidingDot } from "./radial-marker";
import {
  everyBinHasValue,
  radialCurve
} from "./radial-path";
const PULSE_LIMIT_MS = 5e3;
function usePulseExpired(active) {
  const [expired, setExpired] = React.useState(false);
  React.useEffect(() => {
    setExpired(false);
    if (!active) {
      return;
    }
    const id = window.setTimeout(() => setExpired(true), PULSE_LIMIT_MS);
    return () => window.clearTimeout(id);
  }, [active]);
  return expired;
}
function lineAreaFill(dithered, fill, fillId) {
  if (dithered) {
    return `url(#${fillId}-dither)`;
  }
  if (typeof fill === "string") {
    return fill;
  }
  return fill ? `url(#${fillId})` : void 0;
}
function RadialLineImpl({
  dataKey,
  stroke,
  strokeWidth = 2,
  strokeOpacity,
  dash,
  curve,
  closed: closedProp,
  maxValue,
  showMarkers = true,
  markerMotion = "crosshair",
  markerSpring,
  showNowMarker,
  pulse = false,
  markerRadius,
  fadedOpacity = 0.2,
  enterDelay = 0,
  fill = false,
  fillOpacity = 0.28,
  dither,
  className
}) {
  const chart = useRadialChart();
  const groupRef = React.useRef(null);
  const series = chart.series.find((s) => s.dataKey === dataKey);
  let paint = CHART_CHROME.foreground;
  if (stroke) {
    paint = chartColorVar(stroke);
  } else if (series) {
    paint = chartColorVar(series.color, series.index);
  }
  const opacity = strokeOpacity ?? series?.opacity ?? 1;
  const fallbackMax = Math.max(chart.valueMax([dataKey]), 1e-9);
  const scale = React.useMemo(() => {
    if (maxValue !== void 0) {
      return createRadialScale({
        innerRadius: chart.innerRadius,
        maxValue,
        minValue: chart.minValue,
        outerRadius: chart.outerRadius
      });
    }
    return (v) => chart.valueScale(v, fallbackMax);
  }, [maxValue, chart, fallbackMax]);
  const closed = closedProp ?? everyBinHasValue(chart, dataKey);
  const values = chart.data.map((row) => radialNumberAt(row, dataKey));
  const generator = lineRadial().defined((v) => v !== null).angle((_, i) => chart.binAngle(i) * DEG).radius((v) => scale(v ?? 0)).curve(radialCurve(curve, closed));
  const d = generator(values) ?? "";
  const role = stroke ?? series?.color ?? "foreground";
  const roleIndex = series?.index ?? 0;
  const ditherOptions = resolvePolarDither(dither, RADIAL_DITHER_DEFAULTS);
  const keyId = dataKey.replace(/[^a-zA-Z0-9_-]/g, "");
  const fillId = `${chart.chartId}-line-fill-${keyId}`;
  const areaFill = lineAreaFill(Boolean(ditherOptions), fill, fillId);
  const areaD = areaFill ? areaRadial().defined((v) => v !== null).angle((_, i) => chart.binAngle(i) * DEG).innerRadius(chart.innerRadius).outerRadius((v) => scale(v ?? 0)).curve(radialCurve(curve, closed))(values) ?? "" : "";
  const lastIndex = values.reduce(
    (last, v, i) => v === null ? last : i,
    -1
  );
  const nowOn = (showNowMarker ?? !closed) && lastIndex >= 0;
  const r = markerRadius ?? Math.min(5, Math.max(2.5, chart.radius * 0.014));
  const nowPoint = nowOn ? polarToCartesian(chart.binAngle(lastIndex), scale(values[lastIndex] ?? 0)) : null;
  let dashArray;
  if (dash === true) {
    dashArray = `${strokeWidth * 2} ${strokeWidth * 6}`;
  } else if (typeof dash === "string") {
    dashArray = dash;
  }
  const inView = useInView(groupRef);
  const reduced = useReducedMotion() === true;
  const pulseWanted = pulse && nowOn && !chart.motion.reduced && !reduced && inView;
  const pulseExpired = usePulseExpired(pulseWanted);
  const pulsing = pulseWanted && !pulseExpired;
  const total = chart.motion.reveal.duration;
  const local = enterDelay > 0 && total > 0 && chart.revealProgress < 1 ? Math.min(
    1,
    Math.max(
      0,
      (chart.revealProgress * (total + enterDelay) - enterDelay) / total
    )
  ) : chart.revealProgress;
  const clipId = `${chart.chartId}-line-${keyId}`;
  const span = chart.endAngle - chart.startAngle;
  return <g
    ref={groupRef}
    data-slot="radial-line"
    data-series={series ? dataKey : void 0}
    data-comparison={series ? void 0 : dataKey}
    className={className}
    opacity={seriesOpacity(
      chart,
      series ? dataKey : "",
      1,
      series ? fadedOpacity : 1
    )}
  >
      {enterDelay > 0 || areaFill ? <defs>
          {enterDelay > 0 ? <clipPath id={clipId}>
              <path
    d={radialWedgePath(
      chart.radius * 2,
      chart.startAngle,
      chart.startAngle + span * (local >= 1 && chart.fullCircle ? 1 : local)
    )}
  />
            </clipPath> : null}
          {ditherOptions ? <PolarDitherPattern
    arc={{
      endAngle: chart.endAngle * DEG,
      innerRadius: chart.innerRadius,
      outerRadius: chart.outerRadius,
      startAngle: chart.startAngle * DEG
    }}
    color={role}
    id={`${fillId}-dither`}
    index={roleIndex}
    options={ditherOptions}
  /> : null}
          {fill === true && !ditherOptions ? <radialGradient
    cx={0}
    cy={0}
    gradientUnits="userSpaceOnUse"
    id={fillId}
    r={chart.outerRadius}
  >
              <stop
    offset={chart.innerRadius / Math.max(chart.outerRadius, 1)}
    stopColor={chartColorVar(role, roleIndex)}
    stopOpacity={fillOpacity * 0.2}
  />
              <stop
    offset={1}
    stopColor={chartColorVar(role, roleIndex)}
    stopOpacity={fillOpacity}
  />
            </radialGradient> : null}
        </defs> : null}
      {areaFill && areaD ? <path
    clipPath={`url(#${enterDelay > 0 ? clipId : chart.revealClipId})`}
    d={areaD}
    data-mark="line-area"
    fill={areaFill}
  /> : null}
      <path
    data-mark="line"
    d={d}
    fill="none"
    stroke={paint}
    strokeWidth={strokeWidth}
    strokeOpacity={opacity}
    strokeDasharray={dashArray}
    strokeLinecap="round"
    strokeLinejoin="round"
    clipPath={`url(#${enterDelay > 0 ? clipId : chart.revealClipId})`}
  />
      {nowPoint && local >= 1 && <g data-mark="now-marker">
          {pulsing ? <motion.circle
    cx={nowPoint.x}
    cy={nowPoint.y}
    r={r}
    fill={paint}
    initial={{ opacity: 0.4, scale: 1 }}
    animate={{ opacity: 0, scale: 3 }}
    transition={{
      duration: 1,
      ease: EASE_OUT,
      repeat: Number.POSITIVE_INFINITY
    }}
    style={{ transformBox: "fill-box", transformOrigin: "center" }}
  /> : null}
          <circle
    cx={nowPoint.x}
    cy={nowPoint.y}
    r={r}
    fill={paint}
    stroke={CHART_CHROME.surface}
    strokeWidth={1.5}
  />
        </g>}
      {showMarkers ? <RadialRidingDot
    dataKey={dataKey}
    scale={scale}
    markerMotion={markerMotion}
    spring={markerSpring}
    radius={r}
    fill={paint}
    stroke={CHART_CHROME.surface}
  /> : null}
    </g>;
}
const RadialLine = withRadialPart(RadialLineImpl, "svg");
export {
  RadialLine
};
