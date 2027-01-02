import React from "react";
"use client";
import {
  balanceLabelLines,
  CHART_CHROME,
  estimateLabelWidth,
  fitXTicks,
  fitYTicks,
  resolveLabelCount,
  useChart,
  withChartRole
} from "../chart";
import { motion, useReducedMotion } from "framer-motion";
import { useLayoutEffect } from "react";
import { useHoverTransition } from "./bar-context";
function pickRows(count, max, all) {
  if (all || count <= max) {
    return Array.from({ length: count }, (_, i) => i);
  }
  const n = Math.max(1, max);
  const out = /* @__PURE__ */ new Set();
  for (let i = 0; i < n; i += 1) {
    out.add(n === 1 ? 0 : Math.round(i * (count - 1) / (n - 1)));
  }
  return [...out];
}
function ReserveXAxisLines({ lines }) {
  const { reserveXAxisLines } = useChart();
  useLayoutEffect(() => {
    reserveXAxisLines?.(lines);
  }, [lines, reserveXAxisLines]);
  useLayoutEffect(() => () => reserveXAxisLines?.(1), [reserveXAxisLines]);
  return null;
}
function BarXAxisImpl({
  tickerHalfWidth = 50,
  showAllLabels = false,
  maxLabels = 12,
  numTicks = 5,
  formatValue,
  formatLargeNumbers = true,
  yAxisId = "left",
  labelClassName
}) {
  const chart = useChart();
  const reduced = useReducedMotion() === true;
  const hover = useHoverTransition(reduced);
  const {
    innerHeight,
    innerWidth,
    orientation,
    data,
    categoryAt,
    xValues,
    format,
    activeIndex,
    width,
    valueScale
  } = chart;
  const className = labelClassName ?? "text-xs tabular-nums";
  if (orientation === "horizontal") {
    const scale = valueScale(yAxisId);
    const text = formatValue ?? (formatLargeNumbers ? format.tick : format.value);
    const ticks = fitXTicks(
      scale.ticks(numTicks).map((value) => ({
        pixel: scale(value),
        text: text(value),
        value
      })),
      innerWidth
    );
    return <g
      data-slot="chart-x-axis"
      data-axis="value"
      transform={`translate(0,${innerHeight})`}
    >
        {ticks.map((tick) => <text
      key={tick.value}
      x={tick.pixel}
      y={18}
      textAnchor={tick.anchor}
      fill={CHART_CHROME.label}
      className={className}
    >
            {tick.text}
          </text>)}
      </g>;
  }
  const picked = pickRows(
    data.length,
    Math.max(1, resolveLabelCount(maxLabels, width)),
    showAllLabels
  ).map((i) => {
    const text = format.x(xValues[i]);
    return { i, lines: [text], pixel: categoryAt(i), text };
  });
  let rows = picked.map((row) => ({ ...row, anchor: "middle" }));
  if (!showAllLabels) {
    rows = fitXTicks(picked, innerWidth);
    if (rows.length < picked.length) {
      rows = fitXTicks(
        picked.map((row) => {
          const lines = balanceLabelLines(row.text);
          const widest = lines.reduce(
            (a, b) => estimateLabelWidth(b) > estimateLabelWidth(a) ? b : a
          );
          return { ...row, lines, text: widest };
        }),
        innerWidth
      );
    }
  }
  const activePixel = activeIndex === null ? null : categoryAt(activeIndex);
  return <g
    data-slot="chart-x-axis"
    data-axis="category"
    transform={`translate(0,${innerHeight})`}
  >
      <ReserveXAxisLines
    lines={Math.max(1, ...rows.map((row) => row.lines.length))}
  />
      {rows.map(({ i, pixel: x, lines, anchor }) => {
    const hidden = activePixel !== null && Math.abs(x - activePixel) < tickerHalfWidth;
    return <motion.text
      key={i}
      x={x}
      y={18}
      textAnchor={anchor}
      fill={CHART_CHROME.label}
      className={className}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1 }}
      transition={hover}
    >
            {lines.length > 1 ? lines.map((line, n) => <tspan key={line} x={x} dy={n === 0 ? 0 : "1.2em"}>
                    {line}
                  </tspan>) : lines[0]}
          </motion.text>;
  })}
    </g>;
}
const BarXAxis = withChartRole(BarXAxisImpl, { axis: "x" });
function BarYAxisImpl({
  showAllLabels = true,
  maxLabels = 20,
  numTicks = 5,
  formatValue,
  yAxisId = "left",
  labelClassName
}) {
  const {
    orientation,
    data,
    categoryAt,
    xValues,
    format,
    activeIndex,
    valueScale
  } = useChart();
  const className = labelClassName ?? "text-xs tabular-nums";
  if (orientation === "vertical") {
    const scale = valueScale(yAxisId);
    const text = formatValue ?? format.tick;
    const ticks = fitYTicks(
      scale.ticks(numTicks).map((value) => ({
        pixel: scale(value),
        text: text(value),
        value
      }))
    );
    return <g data-slot="chart-y-axis" data-axis="value">
        {ticks.map((tick) => <text
      key={tick.value}
      x={-8}
      y={tick.pixel}
      dy="0.32em"
      textAnchor="end"
      fill={CHART_CHROME.label}
      className={className}
    >
            {tick.text}
          </text>)}
      </g>;
  }
  const rows = fitYTicks(
    pickRows(data.length, maxLabels, showAllLabels).map((i) => ({
      i,
      pixel: categoryAt(i),
      text: format.x(xValues[i])
    }))
  );
  return <g data-slot="chart-y-axis" data-axis="category">
      {rows.map(({ i, pixel, text }) => <text
    key={i}
    x={-8}
    y={pixel}
    dy="0.32em"
    textAnchor="end"
    fill={activeIndex === i ? CHART_CHROME.foreground : CHART_CHROME.label}
    className={className}
  >
          {text}
        </text>)}
    </g>;
}
const BarYAxisMarked = withChartRole(BarYAxisImpl, { axis: "y" });
BarYAxisMarked.barCategoryAxis = true;
const BarYAxis = BarYAxisMarked;
export {
  BarXAxis,
  BarYAxis
};
