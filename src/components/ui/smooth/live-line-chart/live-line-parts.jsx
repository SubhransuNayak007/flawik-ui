"use client";
import {
  CHART_CHROME,
  chartColorVar,
  fitXTicks,
  fitYTicks
} from "../chart";
import { curveMonotoneX, area as d3Area, line as d3Line } from "d3-shape";
import * as React from "react";
import { createPortal } from "react-dom";
import {
  useLiveLineChart
} from "./live-line-context";
function withLiveRole(component, role) {
  const marked = component;
  marked.liveRole = role;
  return marked;
}
const BADGE_GAP = 6;
function LiveLineImpl({
  dataKey: dataKeyProp,
  stroke = "chart-1",
  strokeWidth = 2,
  fill = true,
  pulse = true,
  dotSize = 4,
  badge = true,
  formatValue,
  momentumColors,
  className
}) {
  const chart = useLiveLineChart();
  const key = dataKeyProp ?? chart.dataKey;
  const {
    now,
    window: span,
    tickUnit,
    xScale,
    yScale,
    displayValue,
    innerHeight,
    margin
  } = chart;
  const role = momentumColors ? (momentumColors === true ? {} : momentumColors)[chart.momentum] ?? { down: "negative", flat: "comparison", up: "positive" }[chart.momentum] : stroke;
  const paint = chartColorVar(role);
  const points = React.useMemo(() => {
    const from = now - span - tickUnit;
    const out = [];
    for (const point of chart.data) {
      const v = point[key];
      if (point.time < from || point.time > now || typeof v !== "number" || !Number.isFinite(v)) {
        continue;
      }
      out.push({ time: point.time, value: v });
    }
    const last = out.at(-1);
    if (!last || now > last.time) {
      out.push({ time: now, value: displayValue });
    } else {
      out[out.length - 1] = { time: last.time, value: displayValue };
    }
    return out;
  }, [chart.data, key, now, span, tickUnit, displayValue]);
  const line = d3Line().x((p) => xScale(p.time)).y((p) => yScale(p.value)).curve(curveMonotoneX)(points) ?? "";
  const areaD = fill ? d3Area().x((p) => xScale(p.time)).y0(innerHeight).y1((p) => yScale(p.value)).curve(curveMonotoneX)(points) ?? "" : "";
  const tip = points.at(-1);
  const tipX = tip ? xScale(tip.time) : 0;
  const tipY = tip ? yScale(tip.value) : 0;
  const gradientId = `${chart.chartId}-live-fill`;
  const phase = pulse ? chart.pulsePhase : null;
  const badgeLeft = margin.left + tipX + dotSize + BADGE_GAP;
  const text = formatValue ? formatValue(displayValue) : chart.format.value(displayValue);
  return <g
    data-slot="live-line"
    data-momentum={chart.momentum}
    className={className}
  >
      {fill === true ? <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={paint} stopOpacity={0.24} />
            <stop offset="1" stopColor={paint} stopOpacity={0} />
          </linearGradient>
        </defs> : null}
      <g clipPath={`url(#${chart.chartId}-plot)`}>
        {fill ? <path
    d={areaD}
    data-mark="live-area"
    fill={fill === true ? `url(#${gradientId})` : fill}
  /> : null}
        <path
    data-mark="live-line"
    d={line}
    fill="none"
    stroke={paint}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
      </g>
      {tip ? <g data-part="tip" transform={`translate(${tipX},${tipY})`}>
          {phase === null ? null : <circle
    data-part="pulse"
    r={dotSize + phase * dotSize * 2.5}
    fill={paint}
    opacity={(1 - phase) * 0.35}
  />}
          <circle
    r={dotSize}
    fill={paint}
    stroke={CHART_CHROME.surface}
    strokeWidth={1.5}
  />
        </g> : null}
      {tip && badge && chart.overlay ? createPortal(
    <span
      data-part="badge"
      className="overlay-surface absolute inline-flex -translate-y-1/2 items-center gap-1 rounded-md bg-popover px-1.5 py-0.5 text-popover-foreground text-xs tabular-nums"
      style={{ left: badgeLeft, top: margin.top + tipY }}
    >
              <span
      aria-hidden="true"
      className="size-1.5 rounded-full"
      style={{ backgroundColor: paint }}
    />
              {text}
            </span>,
    chart.overlay
  ) : null}
    </g>;
}
const LiveLine = withLiveRole(LiveLineImpl, "line");
function LiveXAxisImpl({ formatTime, className }) {
  const chart = useLiveLineChart();
  const [from, to] = chart.xScale.domain();
  const unit = chart.tickUnit > 0 ? chart.tickUnit : 1;
  const ticks = [];
  for (let t = Math.ceil(from / unit) * unit; t <= to && ticks.length < 50; t += unit) {
    ticks.push(t);
  }
  const fitted = fitXTicks(
    ticks.map((t) => ({
      pixel: chart.xScale(t),
      t,
      text: formatTime ? formatTime(t) : chart.format.x(new Date(t * 1e3))
    })),
    chart.innerWidth,
    { anchor: "middle", strideKey: (tick) => Math.round(tick.t / unit) }
  );
  return <g data-slot="live-x-axis" className={className}>
      {fitted.map((tick) => <text
    key={tick.t}
    x={tick.pixel}
    y={chart.innerHeight + 16}
    textAnchor="middle"
    fill={CHART_CHROME.label}
    className="text-xs tabular-nums"
  >
          {tick.text}
        </text>)}
    </g>;
}
const LiveXAxis = withLiveRole(LiveXAxisImpl, "x-axis");
function LiveYAxisImpl({
  position = "left",
  formatValue,
  numTicks = 5,
  className
}) {
  const chart = useLiveLineChart();
  const ticks = fitYTicks(
    chart.yScale.ticks(numTicks).map((value) => ({
      pixel: chart.yScale(value),
      text: formatValue ? formatValue(value) : chart.format.tick(value),
      value
    }))
  );
  const left = position === "left";
  return <g data-slot="live-y-axis" className={className}>
      {ticks.map((tick) => <text
    key={tick.value}
    x={left ? -10 : chart.innerWidth + 10}
    y={tick.pixel}
    dy="0.32em"
    textAnchor={left ? "end" : "start"}
    fill={CHART_CHROME.label}
    className="text-xs tabular-nums"
  >
          {tick.text}
        </text>)}
    </g>;
}
const LiveYAxis = withLiveRole(LiveYAxisImpl, "y-axis");
function LiveGridImpl({ numTicks = 5, className }) {
  const chart = useLiveLineChart();
  return <g data-slot="live-grid" className={className}>
      {chart.yScale.ticks(numTicks).map((t) => <line
    key={t}
    x1={0}
    x2={chart.innerWidth}
    y1={chart.yScale(t)}
    y2={chart.yScale(t)}
    stroke={CHART_CHROME.grid}
    strokeDasharray="4 4"
  />)}
    </g>;
}
const LiveGrid = withLiveRole(LiveGridImpl, "grid");
export {
  LiveGrid,
  LiveLine,
  LiveXAxis,
  LiveYAxis
};
