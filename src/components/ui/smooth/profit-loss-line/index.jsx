"use client";
import {
  areaPath,
  chartColorVar,
  isChartColor,
  linePath,
  resolveCurve,
  resolveFadeEdges,
  useChart,
  useChartId,
  useSeriesPoints,
  withChartRole
} from "../chart";
import { useScatterFamilyMessages } from "../scatter-chart";
import { cn } from "../../smooth-lib/utils";
import * as React from "react";
const ProfitLossHoverContext = React.createContext(null);
function ProfitLossLegendHoverProvider({
  children
}) {
  const [hovered, setHovered] = React.useState(null);
  const value = React.useMemo(() => ({ hovered, setHovered }), [hovered]);
  return <ProfitLossHoverContext.Provider value={value}>
      {children}
    </ProfitLossHoverContext.Provider>;
}
function profitLossColor(value, baseline = 0) {
  return value >= baseline ? "positive" : "negative";
}
function ProfitLossLineImpl({
  dataKey,
  yAxisId = "left",
  baseline = 0,
  strokeWidth = 2.5,
  curve = "linear",
  fadeEdges = false,
  positiveColor = "positive",
  negativeColor = "negative",
  positiveFill,
  negativeFill,
  animate = true,
  className
}) {
  const chart = useChart();
  const hover = React.useContext(ProfitLossHoverContext);
  const id = useChartId("pnl");
  const points = useSeriesPoints(dataKey, { yAxisId });
  const curveFn = resolveCurve(curve);
  const d = linePath(points, curveFn, true);
  const scale = chart.valueScale(yAxisId);
  const baselineY = Math.min(chart.innerHeight, Math.max(0, scale(baseline)));
  const fillD = positiveFill || negativeFill ? areaPath(
    points.map((p) => ({ ...p, y0: baselineY })),
    curveFn,
    true
  ) : "";
  const fade = resolveFadeEdges(fadeEdges);
  const masked = fade.left > 0 || fade.right > 0;
  const { margin, innerWidth, innerHeight } = chart;
  const left = -margin.left;
  const fullWidth = innerWidth + margin.left + margin.right;
  const dim = (side) => hover?.hovered !== null && hover?.hovered !== void 0 && hover.hovered !== side ? 0.25 : 1;
  const { hover: hoverMotion } = chart.motion;
  const transition = chart.motion.reduced ? void 0 : `opacity ${hoverMotion.duration}s cubic-bezier(${hoverMotion.ease.join(",")})`;
  return <g
    data-slot="chart-profit-loss-line"
    data-series={dataKey}
    className={className}
    clipPath={animate ? `url(#${chart.revealClipId})` : void 0}
  >
      <defs>
        <clipPath id={`${id}-above`}>
          <rect
    data-part="profit-clip"
    x={left}
    y={-margin.top}
    width={fullWidth}
    height={baselineY + margin.top}
  />
        </clipPath>
        <clipPath id={`${id}-below`}>
          <rect
    data-part="loss-clip"
    x={left}
    y={baselineY}
    width={fullWidth}
    height={innerHeight - baselineY + margin.bottom}
  />
        </clipPath>
        {masked ? <>
            <linearGradient id={`${id}-fade`} x1="0" x2="1" y1="0" y2="0">
              <stop
    offset="0"
    stopColor="white"
    stopOpacity={fade.left ? 0 : 1}
  />
              <stop
    offset={fade.left / 100}
    stopColor="white"
    stopOpacity={1}
  />
              <stop
    offset={1 - fade.right / 100}
    stopColor="white"
    stopOpacity={1}
  />
              <stop
    offset="1"
    stopColor="white"
    stopOpacity={fade.right ? 0 : 1}
  />
            </linearGradient>
            <mask
    id={`${id}-mask`}
    maskUnits="userSpaceOnUse"
    x={0}
    y={-margin.top}
    width={innerWidth}
    height={chart.height}
  >
              <rect
    x={0}
    y={-margin.top}
    width={innerWidth}
    height={chart.height}
    fill={`url(#${id}-fade)`}
  />
            </mask>
          </> : null}
      </defs>
      <g mask={masked ? `url(#${id}-mask)` : void 0}>
        {positiveFill ? <path
    clipPath={`url(#${id}-above)`}
    d={fillD}
    data-mark="profit-area"
    fill={positiveFill}
    opacity={dim(0)}
    style={{ transition }}
  /> : null}
        {negativeFill ? <path
    clipPath={`url(#${id}-below)`}
    d={fillD}
    data-mark="loss-area"
    fill={negativeFill}
    opacity={dim(1)}
    style={{ transition }}
  /> : null}
        <path
    data-mark="profit"
    d={d}
    fill="none"
    stroke={chartColorVar(positiveColor)}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    clipPath={`url(#${id}-above)`}
    opacity={dim(0)}
    style={{ transition }}
  />
        <path
    data-mark="loss"
    d={d}
    fill="none"
    stroke={chartColorVar(negativeColor)}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    clipPath={`url(#${id}-below)`}
    opacity={dim(1)}
    style={{ transition }}
  />
      </g>
    </g>;
}
const roleOf = (value, fallback) => isChartColor(value) ? value : fallback;
const ProfitLossLine = withChartRole(ProfitLossLineImpl, {
  // The tooltip swatch and dot take the side of the hovered value; a ChartLegend entry splits between both roles.
  colorAt: (props, value) => value >= (typeof props.baseline === "number" ? props.baseline : 0) ? roleOf(props.positiveColor, "positive") : roleOf(props.negativeColor, "negative"),
  colors: (props) => [
    roleOf(props.positiveColor, "positive"),
    roleOf(props.negativeColor, "negative")
  ],
  series: "line",
  stackable: false
});
const ALIGN = {
  center: "justify-center",
  end: "justify-end",
  start: "justify-start"
};
function ProfitLossLegendImpl({
  hoveredIndex,
  onHoverChange,
  align = "start",
  positiveColor = "positive",
  negativeColor = "negative",
  profitLabel,
  lossLabel,
  className,
  ...props
}) {
  const messages = useScatterFamilyMessages();
  const hover = React.useContext(ProfitLossHoverContext);
  const current = hoveredIndex === void 0 ? hover?.hovered ?? null : hoveredIndex;
  const set = (index) => {
    hover?.setHovered(index);
    onHoverChange?.(index);
  };
  const items = [
    { color: positiveColor, label: profitLabel ?? messages.profit },
    { color: negativeColor, label: lossLabel ?? messages.loss }
  ];
  return <ul
    {...props}
    data-slot="profit-loss-legend"
    className={cn(
      "flex flex-wrap items-center gap-4 text-muted-foreground text-xs",
      ALIGN[align],
      className
    )}
  >
      {items.map((item, i) => <li
    key={item.label}
    data-hovered={current === i || void 0}
    className={cn(
      "inline-flex items-center gap-1.5 transition-opacity duration-150 ease-out motion-reduce:transition-none",
      current !== null && current !== i && "opacity-50"
    )}
    onPointerEnter={() => set(i)}
    onPointerLeave={() => set(null)}
  >
          <span
    aria-hidden="true"
    className="size-2 rounded-full"
    style={{ backgroundColor: chartColorVar(item.color) }}
  />
          {item.label}
        </li>)}
    </ul>;
}
const ProfitLossLegend = withChartRole(ProfitLossLegendImpl, {
  layer: "html-after"
});
var stdin_default = ProfitLossLine;
export {
  ProfitLossLegend,
  ProfitLossLegendHoverProvider,
  ProfitLossLine,
  stdin_default as default,
  profitLossColor
};
