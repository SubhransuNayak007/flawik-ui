import React from "react";
"use client";
import {
  CHART_CHROME,
  CHART_FOCUS_RING,
  ChartLiveRegion,
  areaPath as chartAreaPath,
  chartColorAlpha,
  chartColorVar,
  linePath as chartLinePath,
  chartMessages,
  chartPointerExit,
  nextIndexForKey,
  resolveCurve,
  useChartFormat,
  useChartId,
  useChartMotion,
  useTweenedNumbers
} from "../chart";
import { cn } from "../../smooth-lib/utils";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import {
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from "react";
import { useSparklineWidth } from "./sparkline-resize";
const sparklineMessages = {
  keyboardHint: chartMessages.keyboardHint,
  point: (position, total, value) => `Point ${position} of ${total}: ${value}`
};
function resolvePadding(padding) {
  if (typeof padding === "number") {
    return { bottom: padding, left: padding, right: padding, top: padding };
  }
  return {
    bottom: padding.bottom ?? 0,
    left: padding.left ?? 0,
    right: padding.right ?? 0,
    top: padding.top ?? 0
  };
}
function readValue(datum, index, accessor) {
  const raw = typeof accessor === "function" ? accessor(datum, index) : datum?.[accessor];
  if (raw === null || raw === void 0 || raw === "") {
    return Number.NaN;
  }
  const n = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(n) ? n : Number.NaN;
}
function barPath({ x, w, y, y0 }, radius) {
  const top = Math.min(y, y0);
  const h = Math.abs(y0 - y);
  const r = Math.max(0, Math.min(radius, w / 2, h));
  if (r === 0) {
    return `M${x},${top}h${w}v${h}h${-w}Z`;
  }
  if (y <= y0) {
    return `M${x},${top + h}V${top + r}Q${x},${top} ${x + r},${top}H${x + w - r}Q${x + w},${top} ${x + w},${top + r}V${top + h}Z`;
  }
  return `M${x},${top}V${top + h - r}Q${x},${top + h} ${x + r},${top + h}H${x + w - r}Q${x + w},${top + h} ${x + w},${top + h - r}V${top}Z`;
}
const barsPath = (bars, radius) => bars.map((bar) => barPath(bar, radius)).join("");
function valueDomain(raw, kind, yDomain) {
  const finite = raw.filter(Number.isFinite);
  let lo = yDomain?.[0] ?? (finite.length ? Math.min(...finite) : 0);
  let hi = yDomain?.[1] ?? (finite.length ? Math.max(...finite) : 1);
  if (kind === "bar") {
    lo = Math.min(lo, 0);
    hi = Math.max(hi, 0);
  }
  if (lo === hi) {
    return [lo - 1, hi + 1];
  }
  return [lo, hi];
}
function SparklineBase({
  kind,
  data,
  dataKey,
  width: fixedWidth,
  height = 32,
  color = "chart-1",
  strokeWidth = 1.5,
  curve = "monotone",
  endDot = false,
  showHighlight = true,
  inactiveOpacity,
  padding,
  yDomain,
  animate = true,
  animationDuration,
  dataTransitionDuration,
  crosshair = "dashed",
  dot = true,
  hoverTransition = true,
  interactive = true,
  hoverIndex,
  onHoverChange,
  fill = "gradient",
  fillOpacity = 0.3,
  barGap = 2,
  barRadius = 1,
  valueFormat,
  formatValue,
  messages,
  className,
  style,
  ref,
  ...props
}) {
  const containerRef = useRef(null);
  useImperativeHandle(ref, () => containerRef.current);
  const width = useSparklineWidth(containerRef, fixedWidth);
  const motionValues = useChartMotion({
    replaceMs: dataTransitionDuration,
    revealMs: animationDuration
  });
  const format = useChartFormat({ formatValue, valueFormat });
  const strings = { ...sparklineMessages, ...messages };
  const id = useChartId("sparkline");
  const rows = useMemo(() => Array.isArray(data) ? data : [], [data]);
  const raw = useMemo(
    () => rows.map((d, i) => readValue(d, i, dataKey)),
    [rows, dataKey]
  );
  const values = useTweenedNumbers(
    raw,
    animate ? motionValues.replace : { ...motionValues.replace, duration: 0 }
  );
  const n = raw.length;
  const pad = resolvePadding(padding ?? (kind === "bar" ? 2 : 4));
  const innerW = Math.max(0, width - pad.left - pad.right);
  const innerH = Math.max(0, height - pad.top - pad.bottom);
  const [lo, hi] = valueDomain(raw, kind, yDomain);
  const y = (v) => pad.top + (hi - v) / (hi - lo) * innerH;
  const slot = n > 0 ? innerW / n : innerW;
  const x = (i) => kind === "bar" ? pad.left + i * slot + slot / 2 : pad.left + (n > 1 ? i * innerW / (n - 1) : innerW / 2);
  const [innerHover, setInnerHover] = useState(null);
  const hovered = hoverIndex === void 0 ? innerHover : hoverIndex;
  const setHovered = (index) => {
    if (index === hovered) {
      return;
    }
    setInnerHover(index);
    onHoverChange?.(index, index === null ? null : rows[index] ?? null);
  };
  const floor = pad.top + innerH;
  const points = values.map((v, i) => ({
    defined: Number.isFinite(raw[i]),
    x: x(i),
    y: y(Number.isFinite(v) ? v : raw[i] ?? 0),
    y0: floor
  }));
  const curveFn = resolveCurve(curve);
  const lineD = kind === "bar" ? "" : chartLinePath(points, curveFn, false);
  const areaD = kind === "area" ? chartAreaPath(points, curveFn, false) : "";
  const baseline = y(Math.max(lo, Math.min(0, hi)));
  const barWidth = Math.max(1, slot - barGap);
  const bars = points.map((p, i) => ({
    defined: p.defined,
    i,
    w: barWidth,
    x: p.x - barWidth / 2,
    y: p.y,
    y0: baseline
  }));
  const hovering = hovered !== null && hovered >= 0 && hovered < n;
  const paint = chartColorVar(color);
  const fadeTo = inactiveOpacity ?? (kind === "bar" ? 0.4 : 0.5);
  const emphasise = hovering && showHighlight && kind !== "bar";
  const seriesOpacity = emphasise ? fadeTo : 1;
  const segment = emphasise && hovered !== null ? chartLinePath(
    points.slice(Math.max(0, hovered - 1), Math.min(n, hovered + 2)),
    curveFn,
    false
  ) : "";
  const still = useReducedMotion() || motionValues.reduced;
  const glide = {
    duration: hoverTransition && !still ? motionValues.tooltip.duration : 0,
    ease: motionValues.tooltip.ease
  };
  const reveal = animate && !motionValues.reduced;
  const onPointer = (event) => {
    if (!n) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const px = event.clientX - rect.left;
    let best = 0;
    for (let i = 1; i < n; i += 1) {
      if (Math.abs(x(i) - px) < Math.abs(x(best) - px)) {
        best = i;
      }
    }
    setHovered(best);
  };
  const onKeyDown = (event) => {
    const next = nextIndexForKey(event.key, hovered, n);
    if (next === void 0) {
      return;
    }
    event.preventDefault();
    setHovered(next);
  };
  const announcement = hovering && hovered !== null ? strings.point(
    hovered + 1,
    n,
    Number.isFinite(raw[hovered]) ? format.value(raw[hovered]) : "\u2013"
  ) : "";
  const active = hovering && hovered !== null ? points[hovered] : void 0;
  const last = points.at(-1);
  const hint = interactive && n > 0 ? strings.keyboardHint : void 0;
  const hintId = `${id}-hint`;
  return <MotionConfig reducedMotion="user">
      {
    /* biome-ignore lint/a11y/noStaticElementInteractions: a keyboard group like the chart root; role is group when interactive. */
  }
      {
    /* biome-ignore lint/a11y/noNoninteractiveElementInteractions: arrow keys move the hovered point inside the group. */
  }
      {
    /* biome-ignore lint/a11y/useAriaPropsSupportedByRole: role is group or img, both take aria-label. */
  }
      <div
    {...props}
    aria-describedby={[props["aria-describedby"], hint && hintId].filter(Boolean).join(" ") || void 0}
    aria-label={props["aria-label"]}
    className={cn(
      "relative block rounded-xs",
      fixedWidth === void 0 && "w-full",
      interactive && CHART_FOCUS_RING,
      className
    )}
    data-chart={`${kind}-sparkline`}
    data-hovered-index={hovering ? hovered ?? void 0 : void 0}
    data-slot="chart"
    onBlur={interactive ? () => setHovered(null) : void 0}
    onKeyDown={interactive ? onKeyDown : void 0}
    ref={containerRef}
    role={interactive ? "group" : "img"}
    style={{ ...style, height, width: fixedWidth }}
    tabIndex={interactive && n ? 0 : void 0}
  >
        <svg
    aria-hidden="true"
    className="block overflow-visible"
    height={height}
    onPointerDown={interactive ? onPointer : void 0}
    {...chartPointerExit(
      interactive ? () => setHovered(null) : void 0
    )}
    onPointerMove={interactive ? onPointer : void 0}
    width={width}
  >
          <defs>
            <clipPath id={`${id}-reveal`}>
              <motion.rect
    animate={{ scaleX: 1 }}
    data-part="reveal"
    height={height + strokeWidth * 4}
    initial={reveal ? { scaleX: 0 } : false}
    style={{ originX: 0 }}
    transition={{
      duration: reveal ? motionValues.reveal.duration : 0,
      ease: motionValues.reveal.ease
    }}
    width={width + strokeWidth * 4}
    x={-strokeWidth * 2}
    y={-strokeWidth * 2}
  />
            </clipPath>
            {kind === "area" && fill === "gradient" ? <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={paint} stopOpacity={fillOpacity} />
                <stop offset="1" stopColor={paint} stopOpacity={0} />
              </linearGradient> : null}
            {crosshair === "gradient" ? <linearGradient id={`${id}-guide`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={paint} stopOpacity={0} />
                <stop offset="0.5" stopColor={paint} stopOpacity={0.8} />
                <stop offset="1" stopColor={paint} stopOpacity={0} />
              </linearGradient> : null}
          </defs>
          <g clipPath={`url(#${id}-reveal)`}>
            {kind === "bar" ? <>
                <path
    d={barsPath(
      bars.filter(
        (b) => b.defined && !(hovering && showHighlight && b.i === hovered)
      ),
      barRadius
    )}
    data-mark="bars"
    fill={paint}
    opacity={hovering && showHighlight ? fadeTo : 1}
  />
                {hovering && showHighlight ? <path
    d={barsPath(
      bars.filter((b) => b.defined && b.i === hovered),
      barRadius
    )}
    data-mark="bar-active"
    fill={paint}
  /> : null}
              </> : <g opacity={seriesOpacity}>
                {kind === "area" ? <path
    d={areaD}
    data-mark="area"
    fill={fill === "gradient" ? `url(#${id}-fill)` : chartColorAlpha(color, fillOpacity)}
  /> : null}
                <path
    d={lineD}
    data-mark="line"
    fill="none"
    stroke={paint}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={strokeWidth}
  />
              </g>}
            {segment ? <path
    d={segment}
    data-part="highlight"
    fill="none"
    stroke={paint}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={strokeWidth}
  /> : null}
            {endDot && !hovering && kind !== "bar" && last ? <circle
    cx={last.x}
    cy={last.y}
    fill={paint}
    r={strokeWidth + 1}
  /> : null}
          </g>
          {active ? <motion.g
    animate={{ x: active.x }}
    data-part="crosshair"
    initial={false}
    transition={glide}
  >
              {crosshair ? <line
    stroke={crosshair === "gradient" ? `url(#${id}-guide)` : CHART_CHROME.crosshair}
    strokeDasharray={crosshair === "dashed" ? "2 2" : void 0}
    strokeWidth={1}
    x1={0}
    x2={0}
    y1={0}
    y2={height}
  /> : null}
              {dot && kind !== "bar" ? <motion.circle
    animate={{ cy: active.y }}
    fill={paint}
    initial={false}
    r={strokeWidth + 1.5}
    stroke={CHART_CHROME.surface}
    strokeWidth={1.5}
    transition={glide}
  /> : null}
            </motion.g> : null}
        </svg>
        {hint ? <span className="sr-only" id={hintId}>
            {hint}
          </span> : null}
        {interactive ? <ChartLiveRegion>{announcement}</ChartLiveRegion> : null}
      </div>
    </MotionConfig>;
}
function LineSparkline(props) {
  return <SparklineBase {...props} kind="line" />;
}
function AreaSparkline(props) {
  return <SparklineBase {...props} kind="area" />;
}
function BarSparkline(props) {
  return <SparklineBase {...props} kind="bar" />;
}
function useSparklineHover() {
  const [state, setState] = useState({ datum: null, index: null });
  const onHoverChange = useCallback(
    (index, datum) => setState({ datum, index }),
    []
  );
  return {
    datum: state.datum,
    index: state.index,
    isHovering: state.index !== null,
    sparklineProps: { hoverIndex: state.index, onHoverChange }
  };
}
var stdin_default = LineSparkline;
export {
  AreaSparkline,
  BarSparkline,
  LineSparkline,
  stdin_default as default,
  sparklineMessages,
  useSparklineHover
};
