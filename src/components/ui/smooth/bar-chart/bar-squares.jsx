import React from "react";
"use client";
import {
  CHART_CHROME,
  ChartPattern,
  chartColorVar,
  chartPatternFill,
  useChart,
  useChartId,
  withChartRole
} from "../chart";
import { motion, useReducedMotion } from "framer-motion";
import {
  barGroupKeys,
  useBarLayout,
  useBarRects,
  useHoverTransition,
  useRowOpacity
} from "./bar-context";
function squareColumn(length, size, gap, fit) {
  if (!(size > 0 && length > 0)) {
    return { count: 0, step: size + gap };
  }
  const count = Math.max(0, Math.floor((length + gap) / (size + gap)));
  if (!fit || count < 2) {
    return { count, step: size + gap };
  }
  return { count, step: size + (length - count * size) / (count - 1) };
}
function squareSizing(rect, gapProp, fitProp, snap) {
  const gap = gapProp ?? snap?.squareGap ?? 3;
  const fit = fitProp ?? snap?.fit ?? false;
  return { fit, gap, size: rect.thickness };
}
function BarSquaresImpl({
  dataKey,
  yAxisId,
  color,
  pattern,
  fill: fillProp,
  squareGap,
  squareRadius = 0.25,
  squareFit,
  useGradient = false,
  gradientStops,
  groupGap,
  fadedOpacity = 0.3,
  animate = true,
  staggerDelay,
  className
}) {
  const chart = useChart();
  const layout = useBarLayout();
  const id = useChartId("bar-squares");
  const series = chart.seriesFor(dataKey);
  const role = color ?? series?.color ?? "chart-1";
  const opacityOf = useRowOpacity(fadedOpacity);
  const reduced = useReducedMotion() === true;
  const hover = useHoverTransition(reduced);
  const rects = useBarRects(dataKey, {
    animate,
    groupGap: groupGap ?? layout.squareSnap?.groupGap ?? 4,
    staggerDelay,
    yAxisId
  });
  if (chart.orientation !== "vertical") {
    return null;
  }
  const stops = useGradient && gradientStops?.length ? gradientStops : null;
  return <g
    data-slot="chart-bar-squares"
    data-series={dataKey}
    className={className}
  >
      <defs>
        {pattern ? <ChartPattern id={`${id}-pattern`} preset={pattern} color={role} /> : null}
      </defs>
      {rects.map((rect) => {
    if (!rect.defined) {
      return null;
    }
    const { gap, fit, size } = squareSizing(
      rect,
      squareGap,
      squareFit,
      layout.squareSnap
    );
    const { count, step } = squareColumn(rect.length, size, gap, fit);
    const toward = rect.endPixel <= rect.basePixel ? -1 : 1;
    const radius = Math.min(0.5, Math.max(0, squareRadius)) * size;
    const gradientId = `${id}-gradient-${rect.index}`;
    let fill = chartColorVar(role);
    if (fillProp) {
      fill = fillProp;
    } else if (pattern) {
      fill = chartPatternFill(`${id}-pattern`);
    } else if (stops) {
      fill = `url(#${gradientId})`;
    }
    return <motion.g
      key={rect.index}
      initial={false}
      animate={{ opacity: opacityOf(rect.index) }}
      transition={hover}
    >
            {stops ? <defs>
                <linearGradient
      id={gradientId}
      gradientUnits="userSpaceOnUse"
      x1={0}
      x2={0}
      y1={rect.basePixel}
      y2={rect.basePixel + toward * Math.max(rect.length, 1)}
    >
                  {stops.map((stop) => <stop
      key={`${stop.offset}-${stop.color}`}
      offset={Math.min(100, Math.max(0, stop.offset)) / 100}
      stopColor={chartColorVar(stop.color)}
    />)}
                </linearGradient>
              </defs> : null}
            <g data-mark="bar" data-index={rect.index} data-end={rect.end}>
              {Array.from({ length: count }, (_, k) => {
      const near = rect.basePixel + toward * k * step;
      const y = toward < 0 ? near - size : near;
      return <rect
        key={y}
        data-square=""
        x={rect.x}
        y={y}
        width={size}
        height={size}
        rx={radius}
        fill={fill}
      />;
    })}
            </g>
          </motion.g>;
  })}
    </g>;
}
const BarSquares = withChartRole(BarSquaresImpl, {
  series: "bar",
  stackable: false
});
function TrackColumn({
  dataKey,
  fill,
  opacity,
  squareGap,
  squareRadius,
  squareFit,
  groupGap
}) {
  const layout = useBarLayout();
  const rects = useBarRects(dataKey, {
    groupGap: groupGap ?? layout.squareSnap?.groupGap ?? 4
  });
  return <g data-series-track={dataKey} opacity={opacity}>
      {rects.map((rect) => {
    if (!rect.defined) {
      return null;
    }
    const { gap, fit, size } = squareSizing(
      rect,
      squareGap,
      squareFit,
      layout.squareSnap
    );
    const filled = squareColumn(rect.length, size, gap, fit).count;
    const full = squareColumn(rect.basePixel, size, gap, fit);
    const radius = Math.min(0.5, Math.max(0, squareRadius ?? 0.25)) * size;
    if (rect.endPixel > rect.basePixel) {
      return null;
    }
    return <g key={rect.index}>
            {Array.from(
      { length: Math.max(0, full.count - filled) },
      (_, k) => {
        const y = rect.basePixel - (filled + k) * full.step - size;
        return y < -0.5 ? null : <rect
          key={y}
          x={rect.x}
          y={y}
          width={size}
          height={size}
          rx={radius}
          fill={fill}
        />;
      }
    )}
          </g>;
  })}
    </g>;
}
function BarColumnTrackImpl({
  color,
  pattern,
  fill: fillProp,
  opacity = 0.3,
  ...rest
}) {
  const chart = useChart();
  const id = useChartId("bar-track");
  if (chart.orientation !== "vertical") {
    return null;
  }
  let fill = CHART_CHROME.grid;
  if (fillProp) {
    fill = fillProp;
  } else if (pattern) {
    fill = chartPatternFill(`${id}-pattern`);
  } else if (color) {
    fill = chartColorVar(color);
  }
  return <g data-slot="chart-bar-column-track">
      <defs>
        {pattern ? <ChartPattern
    id={`${id}-pattern`}
    preset={pattern}
    color={color ?? "comparison"}
  /> : null}
      </defs>
      {barGroupKeys(chart).map((key) => <TrackColumn
    key={key}
    dataKey={key}
    fill={fill}
    opacity={opacity}
    {...rest}
  />)}
    </g>;
}
const BarColumnTrack = withChartRole(BarColumnTrackImpl, {});
export {
  BarColumnTrack,
  BarSquares,
  squareColumn
};
