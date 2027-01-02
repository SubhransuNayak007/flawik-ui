"use client";
import {
  CHART_CHROME,
  chartColorVar,
  isChartColor,
  useChart,
  useTweenedNumbers,
  withChartRole
} from "../chart";
import { motion, useReducedMotion } from "framer-motion";
import * as React from "react";
import { useRowColor } from "./bar";
import {
  barGroupKeys,
  useBarSlot,
  useHoverTransition,
  useRowOpacity
} from "./bar-context";
import { autoStagger, staggeredProgress, toFiniteNumber } from "./bar-geometry";
function useOverlayProgress(animate) {
  const chart = useChart();
  const duration = animate ? chart.motion.reveal.duration : 0;
  const count = chart.data.length;
  const stagger = autoStagger(count, duration);
  return (index) => animate ? staggeredProgress(chart.revealProgress, index, count, duration, stagger) : 1;
}
function BarWhiskerImpl({
  lowKey,
  highKey,
  barKey,
  outliersKey,
  stroke = "foreground",
  colorKey,
  strokeWidth = 1.5,
  strokeDasharray,
  capWidth = 0.5,
  outlierRadius = 3,
  outlierFill,
  fadedOpacity = 0.3,
  groupGap = 4,
  animate = true,
  yAxisId = "left"
}) {
  const chart = useChart();
  const key = barKey ?? barGroupKeys(chart)[0];
  const slot = useBarSlot(key, groupGap);
  const rowColor = useRowColor(colorKey, stroke);
  const opacityOf = useRowOpacity(fadedOpacity);
  const reduced = useReducedMotion() === true;
  const hover = useHoverTransition(reduced);
  const progressOf = useOverlayProgress(animate);
  const target = React.useMemo(
    () => chart.data.flatMap((row) => [
      toFiniteNumber(row[lowKey]) ?? Number.NaN,
      toFiniteNumber(row[highKey]) ?? Number.NaN
    ]),
    [chart.data, lowKey, highKey]
  );
  const tweened = useTweenedNumbers(
    target,
    animate ? chart.motion.replace : { ...chart.motion.replace, duration: 0 }
  );
  if (chart.stacked) {
    return null;
  }
  const scale = chart.valueScale(yAxisId);
  const vertical = chart.orientation === "vertical";
  const at = (centre, value) => vertical ? { x: centre, y: scale(value) } : { x: scale(value), y: centre };
  return <g data-slot="chart-bar-whisker">
      {chart.data.map((row, i) => {
    const low = tweened[i * 2] ?? target[i * 2];
    const high = tweened[i * 2 + 1] ?? target[i * 2 + 1];
    if (!(Number.isFinite(low) && Number.isFinite(high))) {
      return null;
    }
    const centre = chart.categoryAt(i) + slot.offset + slot.thickness / 2;
    const p = progressOf(i);
    const mid = (low + high) / 2;
    const a = at(centre, mid + (low - mid) * p);
    const b = at(centre, mid + (high - mid) * p);
    const paint = chartColorVar(rowColor(i));
    const cap = slot.thickness * capWidth / 2;
    const outliers = outliersKey && Array.isArray(row[outliersKey]) ? row[outliersKey].map(toFiniteNumber) : [];
    let dotFill = CHART_CHROME.surface;
    if (outlierFill === "currentColor") {
      dotFill = paint;
    } else if (outlierFill !== void 0) {
      dotFill = chartColorVar(outlierFill);
    }
    return <motion.g
      key={i}
      data-mark="whisker"
      data-index={i}
      initial={false}
      animate={{ opacity: opacityOf(i) }}
      transition={hover}
    >
            <line
      x1={a.x}
      y1={a.y}
      x2={b.x}
      y2={b.y}
      stroke={paint}
      strokeWidth={strokeWidth}
      strokeDasharray={strokeDasharray}
      strokeLinecap="round"
    />
            {cap > 0 && [a, b].map((end, k) => <line
      key={k}
      x1={vertical ? end.x - cap : end.x}
      x2={vertical ? end.x + cap : end.x}
      y1={vertical ? end.y : end.y - cap}
      y2={vertical ? end.y : end.y + cap}
      stroke={paint}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />)}
            {p >= 1 && outliers.map((value, k) => {
      if (value === null) {
        return null;
      }
      const dot = at(centre, value);
      return <circle
        key={k}
        data-mark="outlier"
        cx={dot.x}
        cy={dot.y}
        r={outlierRadius}
        fill={dotFill}
        stroke={paint}
        strokeWidth={1.25}
      />;
    })}
          </motion.g>;
  })}
    </g>;
}
const BarWhiskerMarked = BarWhiskerImpl;
BarWhiskerMarked.barExtentKeys = (props) => [props.lowKey, props.highKey, props.outliersKey].filter(
  (k) => typeof k === "string"
);
const BarWhisker = withChartRole(BarWhiskerMarked, {});
function BarTickImpl({
  valueKey,
  barKey,
  stroke,
  colorKey,
  strokeWidth = 2,
  strokeDasharray,
  width = 1,
  fadedOpacity = 0.3,
  groupGap = 4,
  animate = true,
  yAxisId = "left"
}) {
  const chart = useChart();
  const key = barKey ?? barGroupKeys(chart)[0];
  const slot = useBarSlot(key, groupGap);
  const opacityOf = useRowOpacity(fadedOpacity);
  const reduced = useReducedMotion() === true;
  const hover = useHoverTransition(reduced);
  const progressOf = useOverlayProgress(animate);
  const target = React.useMemo(
    () => chart.data.map((row) => toFiniteNumber(row[valueKey]) ?? Number.NaN),
    [chart.data, valueKey]
  );
  const tweened = useTweenedNumbers(
    target,
    animate ? chart.motion.replace : { ...chart.motion.replace, duration: 0 }
  );
  if (chart.stacked) {
    return null;
  }
  const scale = chart.valueScale(yAxisId);
  const vertical = chart.orientation === "vertical";
  return <g data-slot="chart-bar-tick">
      {chart.data.map((row, i) => {
    const value = tweened[i] ?? target[i];
    if (!Number.isFinite(value)) {
      return null;
    }
    const centre = chart.categoryAt(i) + slot.offset + slot.thickness / 2;
    const half = slot.thickness * width / 2;
    const v = scale(value);
    const own = colorKey ? row[colorKey] : void 0;
    const role = isChartColor(own) ? own : stroke;
    const paint = role ? chartColorVar(role) : CHART_CHROME.surface;
    return <motion.g
      key={i}
      initial={false}
      animate={{ opacity: opacityOf(i) }}
      transition={hover}
    >
            <line
      data-mark="tick"
      data-index={i}
      x1={vertical ? centre - half : v}
      x2={vertical ? centre + half : v}
      y1={vertical ? v : centre - half}
      y2={vertical ? v : centre + half}
      stroke={paint}
      strokeWidth={strokeWidth}
      strokeDasharray={strokeDasharray}
      strokeLinecap="round"
      opacity={progressOf(i)}
    />
          </motion.g>;
  })}
    </g>;
}
const BarTickMarked = BarTickImpl;
BarTickMarked.barExtentKeys = (props) => typeof props.valueKey === "string" ? [props.valueKey] : [];
const BarTick = withChartRole(BarTickMarked, {});
export {
  BarTick,
  BarWhisker
};
