"use client";
import {
  CHART_CHROME,
  ChartCenterStat,
  ChartPattern,
  ChartState,
  ChartSummary,
  chartColorVar,
  chartPatternFill,
  formatNumber,
  useChartDimensions,
  useChartFormat,
  useChartId,
  useChartMotion,
  useRevealProgress
} from "../chart";
import {
  arcBoundingBox,
  DEG,
  PolarDitherPattern,
  resolvePolarDither,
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
  GaugeDial,
  gaugeNotchFill,
  gaugeRadii,
  gaugeZoneAt
} from "./gauge-dial";
function formatCenter(value, options, format) {
  return options ? formatNumber(value, options, format.locale) : format.value(value);
}
const clamp100 = (v) => Math.min(100, Math.max(0, Number.isFinite(v) ? v : 0));
function asOptions(value) {
  if (!value) {
    return;
  }
  return value === true ? {} : value;
}
function GaugeRoot({
  orientation = "arc",
  value,
  centerValue,
  labelPlacement = "top",
  labelAlign = "start",
  totalNotches = 40,
  spacing = 25,
  notchLengthPercent = 100,
  notchWidthPercent = 80,
  notchCornerRadius = 0,
  uniformWidth,
  startAngle = 135,
  endAngle = 405,
  linearHeight = 24,
  useGradient = false,
  activeGradient = ["chart-1", "chart-5"],
  inactiveGradient,
  activeFill,
  inactiveFill,
  activePattern,
  inactivePattern,
  fill: fillProp,
  dither,
  activeFillOpacity = 1,
  inactiveFillOpacity = 0.8,
  arcStyle = "notches",
  arcThickness = 0.035,
  ruler,
  needle,
  zones,
  zoneDisplay = "band",
  sector,
  progressRing,
  dots,
  glow,
  centerDisc,
  centerFit = true,
  enterTransition,
  enterStaggerScale = 1,
  defaultLabel,
  formatOptions,
  prefix,
  suffix,
  width: widthProp,
  height: heightProp,
  status = "ready",
  onRetry,
  loadingLabel,
  summary,
  locale,
  messages: _messages,
  valueFormat,
  formatValue,
  className,
  style,
  children,
  ...props
}) {
  const messages = useRadialMessages();
  const id = useChartId("gauge");
  const summaryId = `${id}-summary`;
  const motion = useChartMotion();
  const format = useChartFormat({ formatValue, locale, valueFormat });
  const target = clamp100(value);
  const reducedMotion = useReducedMotion() === true;
  const instant = motion.reduced || reducedMotion || motion.reveal.duration <= 0;
  const [shown, setShown] = React.useState(instant ? target : 0);
  const sweep = useMotionValue(instant ? target : 0);
  const mounted = React.useRef(false);
  if (instant && shown !== target) {
    setShown(target);
  }
  React.useEffect(() => {
    if (instant) {
      sweep.set(target);
      mounted.current = true;
      return;
    }
    const delay = mounted.current ? 0 : 0.12 * Math.min(2.5, Math.max(0.25, enterStaggerScale));
    mounted.current = true;
    const controls = animate(sweep, target, {
      bounce: 0,
      delay,
      type: "spring",
      visualDuration: motion.reveal.duration || 0.9,
      ...enterTransition,
      onUpdate: (v) => setShown(v)
    });
    return () => controls.stop();
  }, [
    target,
    instant,
    sweep,
    motion.reveal.duration,
    enterStaggerScale,
    enterTransition
  ]);
  const trackIn = useRevealProgress(motion.reveal, status === "ready");
  const spoken = centerValue ?? target;
  const writtenNumber = centerValue === void 0 ? formatNumber(
    target,
    { maximumFractionDigits: 0, style: "percent", ...formatOptions },
    format.locale
  ) : formatCenter(centerValue, formatOptions, format);
  const written = `${prefix ?? ""}${writtenNumber}${suffix ?? ""}`;
  const writtenCompact = centerValue === void 0 ? void 0 : `${prefix ?? ""}${formatOptions ? formatNumber(
    centerValue,
    { ...formatOptions, compact: true },
    format.locale
  ) : format.tick(centerValue)}${suffix ?? ""}`;
  const label = props["aria-label"] ?? messages.gauge;
  const containerRef = React.useRef(null);
  const polarStart = startAngle + 90;
  const polarEnd = endAngle + 90;
  const box = arcBoundingBox(polarStart, polarEnd);
  const boxWidth = Math.max(0.1, box.maxX - box.minX);
  const boxHeight = Math.max(0.1, box.maxY - box.minY);
  const isArc = orientation === "arc";
  const ratio = isArc ? boxWidth / boxHeight : void 0;
  const { width, height } = useChartDimensions(containerRef, {
    aspectRatio: ratio,
    height: isArc ? heightProp : linearHeight
  });
  const pad = 2;
  const radius = Math.max(
    0,
    Math.min((width - pad * 2) / boxWidth, (height - pad * 2) / boxHeight)
  );
  const cx = (width - boxWidth * radius) / 2 - box.minX * radius;
  const cy = (height - boxHeight * radius) / 2 - box.minY * radius;
  const ditherOptions = resolvePolarDither(dither, {
    from: 0.25,
    kind: "angular",
    to: 1
  });
  const ditherId = `${id}-dither`;
  const fill = ditherOptions ? `url(#${ditherId})` : fillProp;
  const needleOptions = typeof needle === "string" ? { variant: needle } : asOptions(needle);
  const model = {
    activeFill,
    activeFillOpacity,
    activeGradient,
    activePattern,
    arcStyle,
    arcThickness,
    centerDisc: asOptions(centerDisc),
    dots: asOptions(dots),
    end: polarEnd,
    fill,
    format,
    glow: asOptions(glow),
    id,
    inactiveFill,
    inactiveFillOpacity,
    inactiveGradient,
    inactivePattern,
    needle: needleOptions,
    notchCornerRadius,
    notchLengthPercent,
    progressRing: asOptions(progressRing),
    radius,
    ruler: asOptions(ruler),
    sector: asOptions(sector),
    shown,
    spacing,
    start: polarStart,
    totalNotches,
    trackIn,
    uniformWidth: uniformWidth ?? false,
    useGradient,
    zoneDisplay,
    zones
  };
  const radii = gaugeRadii(model);
  const ditherDef = ditherOptions ? <PolarDitherPattern
    arc={{
      endAngle: polarEnd * DEG,
      innerRadius: model.arcStyle === "none" ? 0 : radii.trackInner,
      outerRadius: radii.trackOuter,
      startAngle: polarStart * DEG
    }}
    color={activeFill ?? "chart-1"}
    id={ditherId}
    options={ditherOptions}
    rect={isArc ? void 0 : { height: linearHeight, width, x: 0, y: height - linearHeight }}
  /> : null;
  const patternDefs = <>
      {ditherDef}
      {activePattern ? <ChartPattern
    id={`${id}-active-pattern`}
    preset={activePattern}
    color={activeFill ?? "chart-1"}
  /> : null}
      {inactivePattern ? <ChartPattern
    id={`${id}-inactive-pattern`}
    preset={inactivePattern}
    color={inactiveFill ?? "comparison"}
  /> : null}
      {model.sector?.pattern ? <ChartPattern
    id={`${id}-sector-pattern`}
    preset={model.sector.pattern}
    color={model.sector.color ?? "chart-1"}
  /> : null}
      {children}
    </>;
  const labelBlock = centerValue === void 0 ? null : <div
    data-slot="gauge-label"
    className={cn(
      "flex flex-col gap-0.5",
      isArc && "items-center text-center",
      !isArc && labelAlign === "center" && "items-center text-center",
      !isArc && labelAlign === "end" && "items-end text-end"
    )}
    aria-hidden="true"
  >
        <span
    data-slot="gauge-value"
    className="font-semibold text-2xl text-foreground tabular-nums"
  >
          {written}
        </span>
        <span className="text-muted-foreground text-xs">
          {defaultLabel ?? messages.total}
        </span>
      </div>;
  let plot;
  if (status !== "ready") {
    plot = <ChartState
      status={status}
      onRetry={onRetry}
      shape={isArc ? "disc" : "line"}
      aria-label={status === "loading" ? loadingLabel : void 0}
    />;
  } else if (isArc) {
    plot = <>
        <svg
      width={width}
      height={height}
      className="block overflow-visible"
      aria-hidden="true"
    >
          <defs>{patternDefs}</defs>
          <rect
      data-slot="chart-plane"
      width={width}
      height={height}
      fill="none"
      pointerEvents="none"
    />
          <g transform={`translate(${cx},${cy})`}>
            <GaugeDial model={model} />
          </g>
        </svg>
        {centerValue === void 0 ? null : <div
      data-slot="gauge-label"
      className="pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
      style={{ left: cx, top: cy }}
      aria-hidden="true"
    >
            <ChartCenterStat
      radius={model.centerDisc ? (model.centerDisc.radius ?? 0.19) * radius * 2 : radii.innerLimit}
      fit={centerFit}
      value={written}
      compactValue={writtenCompact}
      label={defaultLabel ?? messages.total}
    />
          </div>}
      </>;
  } else {
    const n = Math.max(1, Math.round(totalNotches));
    const slot = width / n;
    const notchWidth = Math.max(
      1,
      slot * (Math.min(100, Math.max(5, notchWidthPercent)) / 100)
    );
    const notchHeight = linearHeight * (Math.min(100, Math.max(5, notchLengthPercent)) / 100);
    const lit = Math.round(shown / 100 * n);
    const uniform = uniformWidth ?? true;
    const zoneFill = zones?.length && zoneDisplay !== "band";
    const activePaint = activePattern ? chartPatternFill(`${id}-active-pattern`) : chartColorVar(activeFill ?? "chart-1");
    let inactivePaint = inactiveFill ? chartColorVar(inactiveFill) : CHART_CHROME.grid;
    if (inactivePattern) {
      inactivePaint = chartPatternFill(`${id}-inactive-pattern`);
    }
    plot = <svg
      width={width}
      height={height}
      className="block overflow-visible"
      aria-hidden="true"
    >
        <defs>{patternDefs}</defs>
        <g data-slot="gauge-track">
          {Array.from({ length: n }, (_, i) => {
      const isLit = i < lit;
      const t = n > 1 ? i / (n - 1) : 0;
      const zone = zoneFill ? gaugeZoneAt(zones, (i + 0.5) / n * 100) : void 0;
      const notchFill = gaugeNotchFill({
        activeGradient,
        activePaint,
        inactiveFill,
        inactiveGradient,
        inactivePaint,
        isLit,
        t,
        useGradient,
        zoneColor: zone?.color
      });
      const x = i * slot + (slot - notchWidth) / 2;
      const y = height - notchHeight;
      const opacity = isLit ? activeFillOpacity : inactiveFillOpacity * trackIn;
      return <g
        key={i}
        data-mark="notch"
        data-lit={isLit ? "true" : "false"}
        fill={isLit && fill ? fill : notchFill}
        fillOpacity={opacity}
      >
                {uniform ? <rect
        x={x}
        y={y}
        width={notchWidth}
        height={notchHeight}
        rx={Math.min(
          notchCornerRadius,
          notchWidth / 2,
          notchHeight / 2
        )}
      /> : <polygon
        points={`${x},${height} ${x + notchWidth},${height} ${x + notchWidth * 0.7},${y} ${x + notchWidth * 0.3},${y}`}
      />}
              </g>;
    })}
          {zones?.length && zoneDisplay !== "fill" ? zones.map((z, i) => <rect
      key={`z${i}`}
      data-mark="zone"
      x={clamp100(Math.min(z.from, z.to)) / 100 * width}
      y={height + 3}
      width={(clamp100(Math.max(z.from, z.to)) - clamp100(Math.min(z.from, z.to))) / 100 * width}
      height={2}
      fill={chartColorVar(z.color)}
    />) : null}
        </g>
      </svg>;
  }
  const horizontalLabel = !isArc && (labelPlacement === "left" || labelPlacement === "right");
  return <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <div
    {...props}
    role="meter"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={target}
    aria-valuetext={written}
    aria-describedby={summary ? summaryId : void 0}
    data-slot="chart"
    data-chart="gauge"
    data-status={status}
    data-value={spoken}
    className={cn(
      "relative flex w-full gap-2",
      horizontalLabel ? "flex-row items-center" : "flex-col",
      className
    )}
    style={{ width: widthProp, ...style }}
  >
        <ChartSummary id={summaryId}>{summary}</ChartSummary>
        {!isArc && status === "ready" && (labelPlacement === "top" || labelPlacement === "left") && labelBlock}
        <div
    ref={containerRef}
    className={cn("relative min-h-0 w-full", horizontalLabel && "flex-1")}
    style={{
      aspectRatio: isArc && heightProp === void 0 ? `${boxWidth} / ${boxHeight}` : void 0,
      height: isArc ? heightProp : linearHeight
    }}
  >
          {plot}
        </div>
        {!isArc && status === "ready" && (labelPlacement === "bottom" || labelPlacement === "right") && labelBlock}
      </div>
    </MotionConfig>;
}
const Gauge = withPolarMessages(GaugeRoot);
var stdin_default = Gauge;
export {
  Gauge,
  stdin_default as default
};
