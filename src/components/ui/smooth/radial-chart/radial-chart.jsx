"use client";
import {
  CHART_FOCUS_RING,
  ChartLiveRegion,
  ChartState,
  ChartSummary,
  chartPointerExit,
  parseAspectRatio,
  useChartDimensions,
  useChartFormat,
  useChartId,
  useChartMotion,
  useRevealProgress
} from "../chart";
import {
  arcBoundingBox,
  cartesianToAngle,
  createRadialScale,
  nextPolarIndex,
  niceDomain,
  normalizeAngleFrom,
  radialNumberAt,
  radialWedgePath,
  useRadialMessages,
  withPolarMessages
} from "../polar-chart";
import { cn } from "../../smooth-lib/utils";
import {
  animate,
  MotionConfig,
  useMotionValue,
  useReducedMotion
} from "framer-motion";
import * as React from "react";
import {
  defaultRadialLayout,
  RadialChartProvider,
  radialPartOf,
  radialTimeOf,
  resolveRadialSeries
} from "./radial-context";
const DEFAULT_CROSSHAIR_SPRING = {
  damping: 42,
  stiffness: 420
};
function RadialChartRoot({
  data,
  series: seriesProp,
  xDataKey = "time",
  angleType = "clock",
  orientation = "radial",
  startAngle = 0,
  endAngle: endAngleProp,
  fitArc = true,
  trackNow: trackNowProp,
  nowIndex: nowIndexProp,
  maxValue,
  minValue: minValueProp = 0,
  valueKeys,
  niceValues = true,
  ringGap = 0.3,
  layout: layoutProp,
  animate: animateProp = true,
  animationDuration,
  hoveredIndex: hoveredIndexProp,
  onHoverChange,
  maxWidth = 640,
  height,
  aspectRatio,
  interactive = true,
  status = "ready",
  onRetry,
  loadingLabel,
  summary,
  locale,
  messages: _messages,
  valueFormat,
  formatValue,
  xFormat,
  formatX,
  className,
  style,
  children,
  "aria-label": ariaLabel,
  ...props
}) {
  const messages = useRadialMessages();
  const chartId = useChartId("radial-chart");
  const summaryId = `${chartId}-summary`;
  const hintId = `${chartId}-hint`;
  const motion = useChartMotion({ revealMs: animationDuration });
  const format = useChartFormat({
    formatValue,
    formatX,
    locale,
    valueFormat,
    xFormat
  });
  const endAngle = endAngleProp ?? startAngle + 360;
  const span = endAngle - startAngle;
  const fullCircle = Math.abs(span) >= 360;
  const box = fitArc ? arcBoundingBox(startAngle, endAngle) : { maxX: 1, maxY: 1, minX: -1, minY: -1 };
  const boxWidth = Math.max(0.1, box.maxX - box.minX);
  const boxHeight = Math.max(0.1, box.maxY - box.minY);
  const ratio = parseAspectRatio(aspectRatio) ?? boxWidth / boxHeight;
  const containerRef = React.useRef(null);
  const { width, height: measuredHeight } = useChartDimensions(containerRef, {
    aspectRatio: ratio,
    height
  });
  const radius = Math.max(
    0,
    Math.min(width / boxWidth, measuredHeight / boxHeight)
  );
  const cx = (width - boxWidth * radius) / 2 - box.minX * radius;
  const cy = (measuredHeight - boxHeight * radius) / 2 - box.minY * radius;
  const layout = { ...defaultRadialLayout, ...layoutProp };
  const rows = React.useMemo(
    () => Array.isArray(data) ? data : [],
    [data]
  );
  const series = React.useMemo(
    () => resolveRadialSeries(seriesProp ?? []),
    [seriesProp]
  );
  const n = rows.length;
  const step = n > 0 ? span / n : span;
  const trackNow = trackNowProp ?? angleType === "clock";
  const lastWithData = React.useMemo(() => {
    for (let i = rows.length - 1; i >= 0; i -= 1) {
      if (series.some((s) => radialNumberAt(rows[i], s.dataKey) !== null)) {
        return i;
      }
    }
    return -1;
  }, [rows, series]);
  const futureBins = React.useMemo(
    () => rows.map((_, i) => trackNow && i > lastWithData),
    [rows, trackNow, lastWithData]
  );
  const nowIndex = nowIndexProp ?? (trackNow && lastWithData >= 0 ? lastWithData : null);
  const totals = React.useMemo(() => {
    const out = {};
    for (const s of series) {
      out[s.dataKey] = rows.reduce(
        (sum, row, i) => futureBins[i] ? sum : sum + (radialNumberAt(row, s.dataKey) ?? 0),
        0
      );
    }
    return out;
  }, [rows, series, futureBins]);
  const valueMax = React.useCallback(
    (extra = []) => {
      const keys = [
        ...series.map((s) => s.dataKey),
        ...valueKeys ?? [],
        ...extra
      ].filter((k) => typeof k === "string");
      let max = Number.NEGATIVE_INFINITY;
      for (const row of rows) {
        for (const k of keys) {
          max = Math.max(
            max,
            radialNumberAt(row, k) ?? Number.NEGATIVE_INFINITY
          );
        }
      }
      return Number.isFinite(max) ? max : 1;
    },
    [rows, series, valueKeys]
  );
  const stackedMax = React.useCallback(
    (extra = []) => {
      let max = Number.NEGATIVE_INFINITY;
      for (const row of rows) {
        const sum = series.reduce(
          (acc, s) => acc + Math.max(0, radialNumberAt(row, s.dataKey) ?? 0),
          0
        );
        max = Math.max(max, sum);
        for (const k of [...valueKeys ?? [], ...extra]) {
          if (typeof k === "string") {
            max = Math.max(
              max,
              radialNumberAt(row, k) ?? Number.NEGATIVE_INFINITY
            );
          }
        }
      }
      return Number.isFinite(max) && max > 0 ? max : 1;
    },
    [rows, series, valueKeys]
  );
  const minValue = React.useMemo(() => {
    if (typeof minValueProp === "number") {
      return minValueProp;
    }
    const keys = [...series.map((s) => s.dataKey), ...valueKeys ?? []];
    let min = Number.POSITIVE_INFINITY;
    for (const row of rows) {
      for (const k of keys) {
        min = Math.min(min, radialNumberAt(row, k) ?? Number.POSITIVE_INFINITY);
      }
    }
    if (!Number.isFinite(min)) {
      return 0;
    }
    return niceValues ? niceDomain(min, valueMax())[0] : min;
  }, [minValueProp, rows, series, valueKeys, niceValues, valueMax]);
  const effectiveMax = maxValue ?? (orientation === "angular" ? "stacked" : void 0);
  const valueDomain = React.useMemo(() => {
    if (effectiveMax === void 0) {
      return null;
    }
    if (typeof effectiveMax === "number") {
      return [minValue, effectiveMax > minValue ? effectiveMax : minValue + 1];
    }
    const hi = effectiveMax === "auto" ? valueMax() : stackedMax();
    const [, niceHi] = niceDomain(minValue, hi, niceValues);
    return [minValue, niceHi];
  }, [effectiveMax, minValue, valueMax, stackedMax, niceValues]);
  const innerRadius = layout.bandInner * radius;
  const outerRadius = layout.bandOuter * radius;
  const ctxAngles = React.useMemo(() => {
    const binStartAngle = (i) => startAngle + i * step;
    const binEndAngle = (i) => startAngle + (i + 1) * step;
    const binAngle = (i) => startAngle + (i + 0.5) * step;
    const angleToBin = (angle) => {
      if (n === 0) {
        return null;
      }
      const a = normalizeAngleFrom(angle, Math.min(startAngle, endAngle));
      const offset = span >= 0 ? a - startAngle : startAngle - a;
      if (!fullCircle && (offset < 0 || offset > Math.abs(span))) {
        return null;
      }
      return Math.min(n - 1, Math.max(0, Math.floor(offset / Math.abs(step))));
    };
    const fractionToAngle = (f) => startAngle + f * span;
    const times = rows.map((row) => radialTimeOf(row[xDataKey]));
    const t0 = times[0] ?? 0;
    const tLast = times.at(-1) ?? t0;
    const timeStep = n > 1 ? (tLast - t0) / (n - 1) : 1;
    const timeToAngle = (t) => {
      const ms = t instanceof Date ? t.getTime() : t;
      if (n === 0 || timeStep === 0) {
        return startAngle;
      }
      return startAngle + ((ms - t0) / (timeStep * n) + 0.5 / n) * span;
    };
    return {
      angleToBin,
      binAngle,
      binEndAngle,
      binStartAngle,
      fractionToAngle,
      timeToAngle
    };
  }, [startAngle, endAngle, span, step, n, fullCircle, rows, xDataKey]);
  const valueScale = React.useCallback(
    (value, fallbackMax) => {
      const [lo, hi] = valueDomain ?? [
        minValue,
        fallbackMax ?? niceDomain(minValue, valueMax(), niceValues)[1]
      ];
      return createRadialScale({
        innerRadius,
        maxValue: hi,
        minValue: lo,
        outerRadius
      })(value);
    },
    [valueDomain, minValue, valueMax, niceValues, innerRadius, outerRadius]
  );
  const valueToAngle = React.useCallback(
    (value, maxOverride) => {
      const lo = minValue;
      const hi = maxOverride ?? valueDomain?.[1] ?? stackedMax();
      const f = hi > lo ? Math.min(1, Math.max(0, (value - lo) / (hi - lo))) : 0;
      return startAngle + f * span;
    },
    [minValue, valueDomain, stackedMax, startAngle, span]
  );
  const ringBand = React.useCallback(
    (i) => {
      const ringStep = n > 0 ? (outerRadius - innerRadius) / n : outerRadius - innerRadius;
      const gap = Math.min(0.95, Math.max(0, ringGap)) * ringStep;
      const inner = innerRadius + i * ringStep + gap / 2;
      return [inner, inner + ringStep - gap];
    },
    [n, innerRadius, outerRadius, ringGap]
  );
  const binLabel = React.useCallback(
    (i) => {
      const raw = rows[i]?.[xDataKey];
      if (angleType === "time") {
        const t = radialTimeOf(raw);
        return t === null ? String(raw ?? "") : format.xLong(new Date(t));
      }
      if (raw instanceof Date || typeof raw === "number") {
        return format.x(raw);
      }
      return String(raw ?? "");
    },
    [rows, xDataKey, angleType, format]
  );
  const [innerHovered, setInnerHovered] = React.useState(null);
  const hoveredIndex = hoveredIndexProp === void 0 ? innerHovered : hoveredIndexProp;
  const setHoveredIndex = React.useCallback(
    (index) => {
      if (hoveredIndexProp === void 0) {
        setInnerHovered(index);
      }
      onHoverChange?.(index);
    },
    [hoveredIndexProp, onHoverChange]
  );
  const [hoveredSeries, setHoveredSeries] = React.useState(null);
  const restIndex = hoveredIndex ?? nowIndex;
  const targetAngle = restIndex !== null && restIndex < n ? ctxAngles.binAngle(restIndex) : startAngle;
  const crosshairAngle = useMotionValue(targetAngle);
  const [crosshairSpring, setCrosshairSpringState] = React.useState(DEFAULT_CROSSHAIR_SPRING);
  const setCrosshairSpring = React.useCallback(
    (spring) => {
      setCrosshairSpringState(
        (prev) => prev.stiffness === spring.stiffness && prev.damping === spring.damping && prev.mass === spring.mass ? prev : spring
      );
    },
    []
  );
  const reducedMotion = useReducedMotion() === true;
  React.useEffect(() => {
    const current = crosshairAngle.get();
    const target = fullCircle ? targetAngle + 360 * Math.round((current - targetAngle) / 360) : targetAngle;
    if (motion.reduced || reducedMotion || !animateProp) {
      crosshairAngle.set(target);
      return;
    }
    const controls = animate(crosshairAngle, target, {
      type: "spring",
      ...DEFAULT_CROSSHAIR_SPRING,
      ...crosshairSpring
    });
    return () => controls.stop();
  }, [
    targetAngle,
    fullCircle,
    motion.reduced,
    reducedMotion,
    animateProp,
    crosshairAngle,
    crosshairSpring
  ]);
  const revealProgress = useRevealProgress(
    motion.reveal,
    animateProp && status === "ready"
  );
  const context = {
    angleType,
    binCount: n,
    centerRadius: layout.center * radius,
    chartId,
    cx,
    cy,
    data: rows,
    endAngle,
    fullCircle,
    height: measuredHeight,
    innerRadius,
    layout,
    orientation,
    outerRadius,
    radius,
    series,
    startAngle,
    width,
    xDataKey,
    ...ctxAngles,
    binLabel,
    crosshairAngle,
    format,
    futureBins,
    hoveredIndex,
    hoveredSeries,
    minValue,
    motion,
    nowIndex,
    revealClipId: `${chartId}-reveal`,
    revealed: revealProgress >= 1,
    revealProgress,
    ringBand,
    setCrosshairSpring,
    setHoveredIndex,
    setHoveredSeries,
    stackedMax,
    totals,
    trackNow,
    valueDomain,
    valueMax,
    valueScale,
    valueToAngle
  };
  const onPointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - cx;
    const y = event.clientY - rect.top - cy;
    const distance = Math.hypot(x, y);
    if (orientation === "angular") {
      let ring = null;
      for (let i = 0; i < n; i += 1) {
        const [inner, outer] = ringBand(i);
        const pad = (outer - inner) * 0.5;
        if (distance >= inner - pad && distance <= outer + pad) {
          ring = i;
        }
      }
      setHoveredIndex(ring);
      return;
    }
    if (distance < layout.center * radius * 0.6 || distance > radius) {
      setHoveredIndex(null);
      return;
    }
    setHoveredIndex(ctxAngles.angleToBin(cartesianToAngle(x, y)));
  };
  const onKeyDown = (event) => {
    const next = nextPolarIndex(event.key, hoveredIndex, n);
    if (next === void 0) {
      return;
    }
    event.preventDefault();
    setHoveredIndex(next);
  };
  const announcement = React.useMemo(() => {
    if (hoveredIndex === null || !rows[hoveredIndex]) {
      return "";
    }
    const values = series.map((s) => {
      const v = radialNumberAt(rows[hoveredIndex], s.dataKey);
      return `${s.label} ${v === null ? "\u2013" : format.value(v)}`;
    }).join(", ");
    return messages.activePoint(binLabel(hoveredIndex), values);
  }, [hoveredIndex, rows, series, format, messages, binLabel]);
  const elements = React.Children.toArray(children).filter(
    React.isValidElement
  );
  const svgChildren = elements.filter((el) => radialPartOf(el) === "svg");
  const centerChildren = elements.filter((el) => radialPartOf(el) === "center");
  const legendChildren = elements.filter((el) => radialPartOf(el) === "legend");
  const label = ariaLabel ?? messages.chart;
  const revealPath = fullCircle && revealProgress >= 1 ? radialWedgePath(radius * 2, startAngle, startAngle + 360) : radialWedgePath(
    radius * 2,
    startAngle,
    startAngle + span * revealProgress
  );
  return <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <RadialChartProvider value={context}>
        <div
    {...props}
    data-slot="chart"
    data-chart="radial-chart"
    data-status={status}
    className={cn(
      "relative mx-auto flex w-full flex-col items-center gap-3",
      className
    )}
    style={{ maxWidth, ...style }}
  >
          <ChartSummary id={summaryId}>{summary}</ChartSummary>
          <div
    ref={containerRef}
    className="relative w-full"
    style={{
      aspectRatio: height === void 0 ? aspectRatio ?? `${boxWidth} / ${boxHeight}` : void 0,
      height
    }}
  >
            {status === "ready" ? <div
    role={interactive ? "group" : "img"}
    aria-label={label}
    aria-describedby={[summary ? summaryId : null, interactive ? hintId : null].filter(Boolean).join(" ") || void 0}
    aria-roledescription={interactive ? messages.chart : void 0}
    tabIndex={interactive && n ? 0 : void 0}
    onKeyDown={interactive ? onKeyDown : void 0}
    onBlur={interactive ? () => setHoveredIndex(null) : void 0}
    className={cn(
      "absolute inset-0 rounded-md",
      interactive && CHART_FOCUS_RING
    )}
  >
                <svg
    width={width}
    height={measuredHeight}
    className="block overflow-visible"
    aria-hidden="true"
  >
                  <defs>
                    <clipPath id={context.revealClipId}>
                      <path d={revealPath} />
                    </clipPath>
                  </defs>
                  <g transform={`translate(${cx},${cy})`}>{svgChildren}</g>
                  {interactive && n > 0 && <rect
    data-slot="chart-hit-area"
    x={0}
    y={0}
    width={width}
    height={measuredHeight}
    fill="transparent"
    onPointerMove={onPointerMove}
    onPointerDown={onPointerMove}
    {...chartPointerExit(() => setHoveredIndex(null))}
  />}
                </svg>
                {centerChildren.length > 0 && <div
    data-slot="radial-center-layer"
    className="pointer-events-none absolute flex items-center justify-center"
    style={{
      height: layout.center * radius * DIAMETER,
      left: cx - layout.center * radius,
      top: cy - layout.center * radius,
      width: layout.center * radius * DIAMETER
    }}
  >
                    {centerChildren}
                  </div>}
                {interactive ? <>
                    <p id={hintId} className="sr-only">
                      {messages.radialKeyboardHint}
                    </p>
                    <ChartLiveRegion>{announcement}</ChartLiveRegion>
                  </> : null}
              </div> : <ChartState
    status={status}
    onRetry={onRetry}
    shape="disc"
    aria-label={status === "loading" ? loadingLabel ?? void 0 : void 0}
  />}
          </div>
          {status === "ready" && legendChildren}
        </div>
      </RadialChartProvider>
    </MotionConfig>;
}
import {
  createRadialScale as createRadialScale2,
  polarToCartesian,
  radialArcPath,
  radialNumberAt as radialNumberAt2,
  radialWedgePath as radialWedgePath2
} from "../polar-chart";
import {
  defaultRadialLayout as defaultRadialLayout2,
  radialSeriesColor,
  radialTimeOf as radialTimeOf2,
  useRadialChart,
  withRadialPart
} from "./radial-context";
const DIAMETER = 2;
import { RadialArea } from "./radial-area";
import { RadialAxis } from "./radial-axis";
import { RadialBar } from "./radial-bar";
import {
  RadialCenter
} from "./radial-center";
import {
  RadialDotBar
} from "./radial-dot-bar";
import { RadialLegend } from "./radial-legend";
import { RadialLine } from "./radial-line";
import { RadialRingBar } from "./radial-ring-bar";
import { RadialScrubber } from "./radial-scrubber";
const RadialChart = withPolarMessages(RadialChartRoot);
var stdin_default = RadialChart;
export {
  RadialArea,
  RadialAxis,
  RadialBar,
  RadialCenter,
  RadialChart,
  RadialDotBar,
  RadialLegend,
  RadialLine,
  RadialRingBar,
  RadialScrubber,
  createRadialScale2 as createRadialScale,
  stdin_default as default,
  defaultRadialLayout2 as defaultRadialLayout,
  polarToCartesian,
  radialArcPath,
  radialNumberAt2 as radialNumberAt,
  radialSeriesColor,
  radialTimeOf2 as radialTimeOf,
  radialWedgePath2 as radialWedgePath,
  useRadialChart,
  withRadialPart
};
