"use client";
import {
  CHART_CHROME,
  ChartPattern,
  chartColorAlpha,
  chartColorVar,
  chartPatternFill,
  isChartColor,
  useChart,
  useChartId,
  withChartRole
} from "../chart";
import { motion, useReducedMotion } from "framer-motion";
import * as React from "react";
import {
  useBarRects,
  useHoverTransition,
  useRowOpacity
} from "./bar-context";
import {
  barDitherPath,
  barPath,
  capRadius,
  fitValueLabel
} from "./bar-geometry";
function resolveBarDither(dither, stacked) {
  if (!dither) {
    return null;
  }
  const options = dither === true ? {} : dither;
  return {
    cell: options.cell ?? 3,
    color: options.color,
    from: options.from ?? 1,
    gamma: options.gamma ?? 1,
    gap: options.gap ?? 0,
    matrix: options.matrix ?? 8,
    relative: options.relative ?? (stacked ? 1 : 0.35),
    tint: options.tint ?? options.tintOpacity ?? 0.1,
    to: options.to ?? 0
  };
}
function useRowColor(colorKey, fallback) {
  const { data } = useChart();
  return React.useCallback(
    (index) => {
      const value = colorKey ? data[index]?.[colorKey] : void 0;
      return isChartColor(value) ? value : fallback;
    },
    [data, colorKey, fallback]
  );
}
function BarImpl({
  dataKey,
  yAxisId,
  baseKey,
  color,
  colorKey,
  pattern,
  patternColor = "foreground",
  patternOpacity = 0.3,
  dither,
  fill,
  insideStrokeWidth = 0,
  insideStroke,
  lineCap = 6,
  animate = true,
  animationType = "grow",
  fadedOpacity = 0.3,
  staggerDelay,
  stackGap,
  groupGap = 4,
  perspective = false,
  minBarHeight = 0,
  showValue = false,
  valueLabelFormatter,
  valueLabelColor,
  valueLabelOrientation = "auto",
  valueLabelPosition = "center",
  valueLabelClassName,
  className
}) {
  const chart = useChart();
  const id = useChartId("bar");
  const series = chart.seriesFor(dataKey);
  const role = color ?? series?.color ?? "chart-1";
  const rowColor = useRowColor(colorKey, role);
  const opacityOf = useRowOpacity(fadedOpacity);
  const reduced = useReducedMotion() === true;
  const hover = useHoverTransition(reduced);
  const rects = useBarRects(dataKey, {
    animate,
    animationType,
    baseKey: chart.stacked ? void 0 : baseKey,
    groupGap,
    minBarHeight,
    stackGap,
    staggerDelay,
    yAxisId
  });
  const ditherOptions = resolveBarDither(dither, chart.stacked);
  const valueExtent = chart.orientation === "vertical" ? chart.innerHeight : chart.innerWidth;
  const formatLabel = valueLabelFormatter ?? chart.format.value;
  const labelPaint = valueLabelColor ? chartColorVar(valueLabelColor) : CHART_CHROME.surface;
  return <g data-slot="chart-bar" data-series={dataKey} className={className}>
      <defs>
        {pattern && !ditherOptions && !fill && <ChartPattern
    id={`${id}-pattern`}
    preset={pattern}
    color={patternColor}
    opacity={patternOpacity}
  />}
      </defs>
      {rects.map((rect) => {
    if (!rect.defined) {
      return null;
    }
    const rowRole = rowColor(rect.index);
    const paint = chartColorVar(rowRole);
    const radius = perspective || !rect.outer ? 0 : capRadius(lineCap, rect.thickness, rect.length);
    const roundSegment = chart.stacked && !rect.outer && (stackGap ?? 0) > 0 && !perspective ? capRadius(lineCap, rect.thickness, rect.length) : 0;
    const d = barPath(
      rect.x,
      rect.y,
      rect.width,
      rect.height,
      Math.max(radius, roundSegment),
      rect.valueEnd
    );
    const fade = animationType === "fade" ? rect.progress : 1;
    const value = chart.valueOf(dataKey, rect.index);
    const label = showValue && value !== null && rect.progress >= 1 ? formatLabel(value) : null;
    const fit = label ? fitValueLabel(
      label,
      rect.thickness,
      rect.length,
      valueLabelOrientation,
      chart.orientation
    ) : null;
    return <motion.g
      key={rect.index}
      initial={false}
      animate={{ opacity: opacityOf(rect.index) }}
      transition={hover}
    >
            <g opacity={fade}>
              {ditherOptions ? <>
                  <path
      data-mark="bar"
      data-index={rect.index}
      data-start={rect.start}
      data-end={rect.end}
      d={d}
      fill={chartColorAlpha(rowRole, ditherOptions.tint)}
    />
                  <clipPath id={`${id}-clip-${rect.index}`}>
                    <path d={d} />
                  </clipPath>
                  <path
      clipPath={`url(#${id}-clip-${rect.index})`}
      d={barDitherPath(rect, ditherOptions, valueExtent)}
      data-slot="chart-bar-dither"
      fill={chartColorVar(ditherOptions.color ?? rowRole)}
      pointerEvents="none"
      shapeRendering="crispEdges"
    />
                </> : <path
      data-mark="bar"
      data-index={rect.index}
      data-start={rect.start}
      data-end={rect.end}
      d={d}
      fill={fill ?? paint}
    />}
              {pattern && !ditherOptions && !fill && <path
      d={d}
      fill={chartPatternFill(`${id}-pattern`)}
      pointerEvents="none"
    />}
              {insideStrokeWidth > 0 && rect.width > insideStrokeWidth * 2 && rect.height > insideStrokeWidth * 2 && <path
      d={barPath(
        rect.x + insideStrokeWidth / 2,
        rect.y + insideStrokeWidth / 2,
        rect.width - insideStrokeWidth,
        rect.height - insideStrokeWidth,
        Math.max(
          0,
          Math.max(radius, roundSegment) - insideStrokeWidth / 2
        ),
        rect.valueEnd
      )}
      fill="none"
      stroke={chartColorVar(insideStroke ?? rowRole)}
      strokeWidth={insideStrokeWidth}
    />}
              {label && fit ? <BarValueLabel
      rect={rect}
      text={label}
      turned={fit === "vertical"}
      position={valueLabelPosition}
      fill={labelPaint}
      className={valueLabelClassName}
    /> : null}
            </g>
          </motion.g>;
  })}
    </g>;
}
function BarValueLabel({
  rect,
  text,
  turned,
  position,
  fill,
  className
}) {
  const inset = (turned ? text.length * 3.3 : 8) + 4;
  const along = (() => {
    const toward = rect.endPixel >= rect.basePixel ? 1 : -1;
    if (position === "center") {
      return (rect.basePixel + rect.endPixel) / 2;
    }
    if (position === "top") {
      return rect.endPixel - toward * inset;
    }
    return rect.basePixel + toward * inset;
  })();
  const vertical = rect.valueEnd === "top" || rect.valueEnd === "bottom";
  const x = vertical ? rect.centre : along;
  const y = vertical ? along : rect.centre;
  return <text
    data-slot="chart-bar-value"
    x={x}
    y={y}
    dy="0.35em"
    textAnchor="middle"
    fill={fill}
    transform={turned ? `rotate(-90 ${x} ${y})` : void 0}
    className={className ?? "font-medium text-xs tabular-nums"}
    pointerEvents="none"
  >
      {text}
    </text>;
}
const Bar = withChartRole(BarImpl, {
  extentProps: ["baseKey"],
  series: "bar"
});
export {
  Bar,
  useRowColor
};
