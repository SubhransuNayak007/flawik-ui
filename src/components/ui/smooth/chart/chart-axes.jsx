import React from "react";
"use client";
import { motion } from "framer-motion";
import { CHART_CHROME, chartColorVar } from "./chart-colors";
import { useChart, withChartRole } from "./chart-context";
import { useChartReducedMotion } from "./chart-motion";
import { fitXTicks, fitYTicks } from "./chart-tick-fit";
function resolveLabelCount(count, width) {
  if (typeof count === "number") {
    return count;
  }
  let n = count.base;
  if (width >= 640 && count.sm !== void 0) {
    n = count.sm;
  }
  if (width >= 768 && count.md !== void 0) {
    n = count.md;
  }
  if (width >= 1024 && count.lg !== void 0) {
    n = count.lg;
  }
  if (width >= 1280 && count.xl !== void 0) {
    n = count.xl;
  }
  return n;
}
function ChartXAxisImpl({
  numTicks = 5,
  tickMode = "data",
  labels,
  hoverEffect = "fade",
  tickerHalfWidth = 50,
  activeLabelColor = "foreground",
  nearbyLabelColor,
  highlightRadius = 80,
  labelClassName
}) {
  const {
    data,
    xValues,
    categoryAt,
    categoryPixel,
    innerWidth,
    innerHeight,
    width,
    activeIndex,
    format,
    xKind,
    motion: m
  } = useChart();
  const reduced = useChartReducedMotion();
  const count = Math.max(1, resolveLabelCount(numTicks, width));
  const ticks = [];
  if (tickMode === "domain" && (xKind === "time" || xKind === "linear") && xValues.length > 1) {
    const [first] = xValues;
    const last = xValues.at(-1) ?? first;
    const a = first instanceof Date ? first.getTime() : Number(first);
    const b = last instanceof Date ? last.getTime() : Number(last);
    for (let i = 0; i < count; i += 1) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const raw = a + (b - a) * t;
      const value = first instanceof Date ? new Date(raw) : raw;
      ticks.push({
        index: null,
        pixel: categoryPixel(value),
        text: format.x(value)
      });
    }
  } else if (data.length) {
    const n = Math.min(count, data.length);
    const picked = /* @__PURE__ */ new Set();
    for (let i = 0; i < n; i += 1) {
      picked.add(n === 1 ? 0 : Math.round(i * (data.length - 1) / (n - 1)));
    }
    for (const i of picked) {
      ticks.push({
        index: i,
        pixel: categoryAt(i),
        text: labels?.[i] ?? format.x(xValues[i])
      });
    }
  }
  const activePixel = activeIndex === null ? null : categoryAt(activeIndex);
  const fitted = fitXTicks(ticks, innerWidth);
  return <g data-slot="chart-x-axis" transform={`translate(0,${innerHeight})`}>
      {fitted.map((tick, i) => {
    const distance = activePixel === null ? Number.POSITIVE_INFINITY : Math.abs(tick.pixel - activePixel);
    const isActive = tick.index !== null && tick.index === activeIndex;
    let opacity = 1;
    let fill = CHART_CHROME.label;
    if (hoverEffect === "fade" && distance < tickerHalfWidth) {
      opacity = 0;
    }
    if (hoverEffect === "highlight") {
      if (isActive || distance < 1) {
        fill = chartColorVar(activeLabelColor);
      } else if (nearbyLabelColor && distance < highlightRadius) {
        fill = chartColorVar(nearbyLabelColor);
      }
    }
    return <motion.text
      key={`${tick.text}-${i}`}
      x={tick.pixel}
      y={18}
      textAnchor={tick.anchor}
      fill={fill}
      className={labelClassName ?? "text-xs tabular-nums"}
      animate={{ opacity }}
      transition={{
        duration: reduced ? 0 : m.hover.duration,
        ease: m.hover.ease
      }}
    >
            {tick.text}
          </motion.text>;
  })}
    </g>;
}
const ChartXAxis = withChartRole(ChartXAxisImpl, { axis: "x" });
function ChartYAxisImpl({
  yAxisId = "left",
  orientation,
  numTicks = 5,
  formatLargeNumbers = true,
  formatValue,
  labelClassName
}) {
  const { valueScale, innerWidth, format } = useChart();
  const side = orientation ?? (yAxisId === "right" ? "right" : "left");
  const scale = valueScale(yAxisId);
  const text = formatValue ?? (formatLargeNumbers ? format.tick : format.value);
  const x = side === "left" ? -8 : innerWidth + 8;
  const ticks = fitYTicks(
    scale.ticks(numTicks).map((value) => ({
      pixel: scale(value),
      text: text(value),
      value
    }))
  );
  return <g data-slot="chart-y-axis" data-axis={yAxisId}>
      {ticks.map((tick) => <text
    key={tick.value}
    x={x}
    y={tick.pixel}
    dy="0.32em"
    textAnchor={side === "left" ? "end" : "start"}
    fill={CHART_CHROME.label}
    className={labelClassName ?? "text-xs tabular-nums"}
  >
          {tick.text}
        </text>)}
    </g>;
}
const ChartYAxis = withChartRole(ChartYAxisImpl, { axis: "y" });
export {
  ChartXAxis,
  ChartYAxis,
  resolveLabelCount
};
