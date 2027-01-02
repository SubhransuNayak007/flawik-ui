"use client";
import { area as d3Area, line as d3Line } from "d3-shape";
import * as React from "react";
import { FadeMask, hasFade } from "./chart-annotation-shared";
import { chartColorVar } from "./chart-colors";
import { useChart, withChartRole } from "./chart-context";
import { resolveCurve } from "./chart-curves";
import { useTweenedNumbers } from "./chart-motion";
import {
  ChartPattern,
  chartPatternFill,
  useChartId
} from "./chart-patterns";
function rawToNumber(raw) {
  if (typeof raw === "number") {
    return raw;
  }
  if (raw === null || raw === void 0 || raw === "") {
    return Number.NaN;
  }
  return Number(raw);
}
function withBollingerBands(data, options) {
  const {
    dataKey,
    period = 20,
    multiplier = 2,
    minPeriods = period,
    upperKey = `${dataKey}Upper`,
    lowerKey = `${dataKey}Lower`,
    middleKey = `${dataKey}Sma`
  } = options;
  const size = Math.max(1, Math.floor(period));
  return data.map((row, i) => {
    const window = [];
    for (let j = Math.max(0, i - size + 1); j <= i; j += 1) {
      const raw = data[j][dataKey];
      const n = rawToNumber(raw);
      if (Number.isFinite(n)) {
        window.push(n);
      }
    }
    if (window.length < Math.max(1, minPeriods)) {
      return { ...row, [upperKey]: null, [lowerKey]: null, [middleKey]: null };
    }
    const mean = window.reduce((s, v) => s + v, 0) / window.length;
    const variance = window.reduce((s, v) => s + (v - mean) ** 2, 0) / window.length;
    const sd = Math.sqrt(variance);
    return {
      ...row,
      [upperKey]: mean + multiplier * sd,
      [lowerKey]: mean - multiplier * sd,
      [middleKey]: mean
    };
  });
}
function resolveSides(fade) {
  if (!fade) {
    return { bottom: false, left: false, right: false, top: false };
  }
  if (fade === true) {
    return { bottom: true, left: true, right: true, top: true };
  }
  if (fade === "left") {
    return { bottom: false, left: true, right: false, top: false };
  }
  if (fade === "right") {
    return { bottom: false, left: false, right: true, top: false };
  }
  return {
    bottom: !!fade.bottom,
    left: !!fade.left,
    right: !!fade.right,
    top: !!fade.top
  };
}
function toNumber(raw) {
  if (raw === null || raw === void 0 || raw === "") {
    return null;
  }
  const n = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(n) ? n : null;
}
function ChartBandImpl({
  upperKey,
  lowerKey,
  yAxisId = "left",
  curve,
  fill = "chart-1",
  negativeFill,
  fillType = "solid",
  fillOpacity = 0.15,
  gradientToOpacity = 0,
  pattern = "diagonal-up",
  patternColor,
  patternScale,
  patternStrokeWidth,
  patternOpacity = 1,
  stroke,
  strokeWidth = 1,
  strokeDasharray,
  strokeOpacity = 1,
  upperStroke,
  lowerStroke,
  fadeEdges = false,
  fadeSize = 0.15,
  animate = true,
  className
}) {
  const chart = useChart();
  const id = useChartId("band");
  const curveFn = resolveCurve(curve);
  const scale = chart.valueScale(yAxisId);
  const target = React.useMemo(() => {
    const upper = [];
    const lower = [];
    const defined = [];
    for (const row of chart.data) {
      const u = toNumber(row[upperKey]);
      const l = toNumber(row[lowerKey]);
      defined.push(u !== null && l !== null);
      upper.push(u ?? 0);
      lower.push(l ?? 0);
    }
    return { defined, lower, upper };
  }, [chart.data, upperKey, lowerKey]);
  const tweened = useTweenedNumbers(
    [...target.upper, ...target.lower],
    chart.motion.replace
  );
  const n = target.upper.length;
  const vertical = chart.orientation === "vertical";
  const points = target.upper.map((_, i) => {
    const u = tweened[i] ?? target.upper[i];
    const l = tweened[n + i] ?? target.lower[i];
    return {
      defined: target.defined[i],
      lower: scale(l),
      upper: scale(u),
      x: chart.categoryAt(i)
    };
  });
  const ok = (p) => p.defined && Number.isFinite(p.x) && Number.isFinite(p.upper) && Number.isFinite(p.lower);
  const bandArea = vertical ? d3Area().defined(ok).x((p) => p.x).y0((p) => p.lower).y1((p) => p.upper).curve(curveFn) : d3Area().defined(ok).y((p) => p.x).x0((p) => p.lower).x1((p) => p.upper).curve(curveFn);
  const edgeLine = (edge) => (vertical ? d3Line().defined(ok).x((p) => p.x).y((p) => p[edge]).curve(curveFn) : d3Line().defined(ok).y((p) => p.x).x((p) => p[edge]).curve(curveFn))(points) ?? "";
  const d = bandArea(points) ?? "";
  const outerLow = vertical ? -chart.margin.top - 4 : -chart.margin.left - 4;
  const outerHigh = vertical ? chart.height + 4 : chart.width + 4;
  const sideOfLower = (towards) => (vertical ? d3Area().defined(ok).x((p) => p.x).y0(() => towards).y1((p) => p.lower).curve(curveFn) : d3Area().defined(ok).y((p) => p.x).x0(() => towards).x1((p) => p.lower).curve(curveFn))(points) ?? "";
  const positiveSide = vertical ? outerLow : outerHigh;
  const negativeSide = vertical ? outerHigh : outerLow;
  const usable = points.filter(ok);
  const minV = usable.length ? Math.min(...usable.map((p) => Math.min(p.upper, p.lower))) : 0;
  const maxV = usable.length ? Math.max(...usable.map((p) => Math.max(p.upper, p.lower))) : 0;
  const sides = resolveSides(fadeEdges);
  const size = Math.min(0.5, Math.max(0, fadeSize));
  const catFade = { end: sides.right ? size : 0, start: sides.left ? size : 0 };
  const valFade = vertical ? { end: sides.bottom ? size : 0, start: sides.top ? size : 0 } : { end: sides.top ? size : 0, start: sides.bottom ? size : 0 };
  const catLen = vertical ? chart.innerWidth : chart.innerHeight;
  const pad = Math.max(strokeWidth, 1) * 2;
  const paintFor = (role, key) => {
    if (fillType === "gradient") {
      return `url(#${id}-${key}-gradient)`;
    }
    if (fillType === "pattern") {
      return chartPatternFill(`${id}-${key}-pattern`);
    }
    return chartColorVar(role);
  };
  const fillDefs = (role, key) => {
    if (fillType === "pattern") {
      return <ChartPattern
        key={key}
        id={`${id}-${key}-pattern`}
        preset={pattern}
        color={patternColor ?? role}
        scale={patternScale}
        strokeWidth={patternStrokeWidth}
        opacity={patternOpacity}
      />;
    }
    return fillType === "gradient" ? <linearGradient
      key={key}
      id={`${id}-${key}-gradient`}
      {...vertical ? { x1: 0, x2: 0, y1: 0, y2: 1 } : { x1: 1, x2: 0, y1: 0, y2: 0 }}
    >
        <stop
      offset="0"
      stopColor={chartColorVar(role)}
      stopOpacity={fillOpacity}
    />
        <stop
      offset="1"
      stopColor={chartColorVar(role)}
      stopOpacity={gradientToOpacity}
    />
      </linearGradient> : null;
  };
  const areaOpacity = fillType === "solid" ? fillOpacity : 1;
  const edgeStyle = (override) => {
    if (override === false) {
      return null;
    }
    const width = override?.strokeWidth ?? strokeWidth;
    if (width <= 0) {
      return null;
    }
    return {
      stroke: chartColorVar(override?.stroke ?? stroke ?? fill),
      strokeDasharray: override?.strokeDasharray ?? strokeDasharray,
      strokeOpacity: override?.strokeOpacity ?? strokeOpacity,
      strokeWidth: width
    };
  };
  const upperStyle = edgeStyle(upperStroke);
  const lowerStyle = edgeStyle(lowerStroke);
  const catMask = hasFade(catFade);
  const valMask = hasFade(valFade) && maxV > minV;
  return <g
    data-slot="chart-band"
    data-series={`${lowerKey}:${upperKey}`}
    className={className}
    pointerEvents="none"
    clipPath={animate ? `url(#${chart.revealClipId})` : void 0}
  >
      <defs>
        {fillDefs(fill, "pos")}
        {negativeFill ? fillDefs(negativeFill, "neg") : null}
        {negativeFill ? <>
            <clipPath id={`${id}-pos-clip`}>
              <path d={sideOfLower(positiveSide)} />
            </clipPath>
            <clipPath id={`${id}-neg-clip`}>
              <path d={sideOfLower(negativeSide)} />
            </clipPath>
          </> : null}
        {catMask && <FadeMask
    id={`${id}-cat`}
    x={vertical ? 0 : outerLow}
    y={vertical ? outerLow : 0}
    width={vertical ? catLen : outerHigh - outerLow}
    height={vertical ? outerHigh - outerLow : catLen}
    direction={vertical ? "horizontal" : "vertical"}
    fade={catFade}
  />}
        {valMask ? <FadeMask
    id={`${id}-val`}
    x={vertical ? -pad : minV - pad}
    y={vertical ? minV - pad : -pad}
    width={vertical ? chart.innerWidth + pad * 2 : maxV - minV + pad * 2}
    height={vertical ? maxV - minV + pad * 2 : chart.innerHeight + pad * 2}
    direction={vertical ? "vertical" : "horizontal"}
    fade={valFade}
  /> : null}
      </defs>
      <g mask={catMask ? `url(#${id}-cat)` : void 0}>
        <g mask={valMask ? `url(#${id}-val)` : void 0}>
          <path
    data-mark="band"
    d={d}
    fill={paintFor(fill, "pos")}
    fillOpacity={areaOpacity}
    clipPath={negativeFill ? `url(#${id}-pos-clip)` : void 0}
  />
          {negativeFill ? <path
    data-mark="band-negative"
    d={d}
    fill={paintFor(negativeFill, "neg")}
    fillOpacity={areaOpacity}
    clipPath={`url(#${id}-neg-clip)`}
  /> : null}
          {upperStyle && <path
    data-mark="band-upper"
    d={edgeLine("upper")}
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...upperStyle}
  />}
          {lowerStyle && <path
    data-mark="band-lower"
    d={edgeLine("lower")}
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...lowerStyle}
  />}
        </g>
      </g>
    </g>;
}
const ChartBand = withChartRole(ChartBandImpl, {
  extentProps: ["upperKey", "lowerKey"],
  series: "band",
  stackable: false
});
export {
  ChartBand,
  withBollingerBands
};
