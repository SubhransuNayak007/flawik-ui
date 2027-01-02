"use client";
import {
  CartesianChart,
  chartColorVar,
  isChartColor,
  useChart,
  useSeriesPoints,
  withChartRole
} from "../chart";
import * as React from "react";
import { normalizeScatterFamilyChildren } from "./scatter-series-normalize";
import { hasContinuousX, insetXDomain } from "./scatter-x-inset";
const DEFAULT_JITTER_X = 0.35;
function resolveScatterJitter(jitter) {
  if (jitter === void 0 || jitter === false) {
    return null;
  }
  if (jitter === true) {
    return { seed: 1, x: DEFAULT_JITTER_X, y: 0 };
  }
  if (typeof jitter === "number") {
    return { seed: 1, x: Math.min(1, Math.max(0, jitter)), y: 0 };
  }
  return {
    seed: jitter.seed ?? 1,
    x: Math.min(1, Math.max(0, jitter.x ?? 0)),
    y: Math.max(0, jitter.y ?? 0)
  };
}
const ScatterJitterContext = React.createContext(null);
function seededUnit(seed, a, b) {
  let t = seed * 2654435761 ^ a * 2246822519 ^ b * 3266489917;
  t = Math.imul(t ^ t >>> 15, t | 1);
  t ^= t + Math.imul(t ^ t >>> 7, t | 61);
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function ScatterChart({
  jitter,
  formatXLabel,
  formatX,
  children,
  data,
  xDataKey = "date",
  xDomain,
  ...props
}) {
  const resolved = React.useMemo(() => resolveScatterJitter(jitter), [jitter]);
  const rows = React.useMemo(() => Array.isArray(data) ? data : [], [data]);
  const normalized = React.useMemo(
    () => normalizeScatterFamilyChildren(children),
    [children]
  );
  const paddedDomain = React.useMemo(
    () => !xDomain && resolved && resolved.x > 0 && hasContinuousX(rows, xDataKey) ? insetXDomain(rows, xDataKey, resolved.x / 2 + 0.15) : void 0,
    [xDomain, resolved, rows, xDataKey]
  );
  return <ScatterJitterContext.Provider value={resolved}>
      <CartesianChart
    {...props}
    data={rows}
    xDataKey={xDataKey}
    xDomain={xDomain ?? paddedDomain}
    formatX={formatX ?? formatXLabel}
    options={{ name: "scatter-chart", skeleton: "block" }}
  >
        {normalized}
      </CartesianChart>
    </ScatterJitterContext.Provider>;
}
const ACTIVE_SCALE = 1.4;
function ScatterImpl({
  dataKey,
  yAxisId = "left",
  color,
  fill,
  stroke,
  strokeWidth = 0,
  ringGap = 2,
  radius = 5,
  fadeOnHover = true,
  inactiveOpacity = 0.3,
  inactiveMode = "opacity",
  inactiveBlur = 2,
  showActiveHighlight = true,
  yGradient,
  animate = true,
  className
}) {
  const chart = useChart();
  const jitter = React.useContext(ScatterJitterContext);
  const series = chart.seriesFor(dataKey);
  const index = series?.index ?? 0;
  const customPaint = fill !== void 0 && !isChartColor(fill) ? fill : null;
  const dotRole = (isChartColor(fill) ? fill : void 0) ?? color ?? series?.color;
  const gradient = yGradient ? {
    from: typeof yGradient === "object" && yGradient.from || "negative",
    to: typeof yGradient === "object" && yGradient.to || "positive"
  } : null;
  const dotPaint = customPaint ?? chartColorVar(dotRole, index);
  const heightPaint = (y) => {
    if (!gradient || customPaint) {
      return dotPaint;
    }
    const t = chart.innerHeight > 0 ? Math.min(1, Math.max(0, 1 - y / chart.innerHeight)) : 0.5;
    return `color-mix(in oklab, ${chartColorVar(gradient.to)} ${Math.round(t * 100)}%, ${chartColorVar(gradient.from)})`;
  };
  const ringPaint = chartColorVar(stroke ?? dotRole, index);
  const points = useSeriesPoints(dataKey, { yAxisId });
  const stepPx = React.useMemo(() => {
    if (!jitter) {
      return 0;
    }
    const xs = [
      ...new Set(
        points.map((p) => Math.round(p.x * 100) / 100).filter(Number.isFinite)
      )
    ].sort((a, b) => a - b);
    let step = Number.POSITIVE_INFINITY;
    for (let i = 1; i < xs.length; i += 1) {
      step = Math.min(step, xs[i] - xs[i - 1]);
    }
    return Number.isFinite(step) ? step : chart.bandWidth;
  }, [jitter, points, chart.bandWidth]);
  const active = chart.activeIndex;
  const dimming = fadeOnHover && active !== null;
  const { hover } = chart.motion;
  const easing = `cubic-bezier(${hover.ease.join(",")})`;
  const transition = chart.motion.reduced ? void 0 : ["opacity", "transform", "filter"].map((property) => `${property} ${hover.duration}s ${easing}`).join(", ");
  return <g
    data-slot="chart-scatter"
    data-series={dataKey}
    className={className}
    clipPath={animate ? `url(#${chart.revealClipId})` : void 0}
  >
      {points.map((point, i) => {
    if (!(point.defined && Number.isFinite(point.x) && Number.isFinite(point.y))) {
      return null;
    }
    const dx = jitter && jitter.x > 0 ? (seededUnit(jitter.seed, i, index) - 0.5) * jitter.x * stepPx : 0;
    const dy = jitter && jitter.y > 0 ? (seededUnit(jitter.seed + 7, i, index) - 0.5) * 2 * jitter.y : 0;
    const isActive = active === i;
    const dimmed = dimming && !isActive;
    return <g
      key={i}
      transform={`translate(${point.x + dx},${point.y + dy})`}
    >
            <g
      data-mark="point"
      data-active={isActive || void 0}
      opacity={dimmed ? inactiveOpacity : 1}
      style={{
        filter: dimmed && inactiveMode === "blur" ? `blur(${inactiveBlur}px)` : void 0,
        transform: isActive && showActiveHighlight ? `scale(${ACTIVE_SCALE})` : void 0,
        transformBox: "fill-box",
        transformOrigin: "center",
        transition
      }}
    >
              <circle r={radius} fill={heightPaint(point.y)} />
              {strokeWidth > 0 && <circle
      r={radius + ringGap + strokeWidth / 2}
      fill="none"
      stroke={ringPaint}
      strokeWidth={strokeWidth}
    />}
            </g>
          </g>;
  })}
    </g>;
}
const Scatter = withChartRole(ScatterImpl, {
  series: "scatter",
  stackable: false
});
import {
  scatterFamilyMessages,
  useScatterFamilyMessages
} from "./scatter-family-messages";
import { normalizeScatterFamilyChildren as normalizeScatterFamilyChildren2 } from "./scatter-series-normalize";
import { hasContinuousX as hasContinuousX2, insetXDomain as insetXDomain2, smallestXStep } from "./scatter-x-inset";
var stdin_default = ScatterChart;
export {
  Scatter,
  ScatterChart,
  stdin_default as default,
  hasContinuousX2 as hasContinuousX,
  insetXDomain2 as insetXDomain,
  normalizeScatterFamilyChildren2 as normalizeScatterFamilyChildren,
  resolveScatterJitter,
  scatterFamilyMessages,
  smallestXStep,
  useScatterFamilyMessages
};
