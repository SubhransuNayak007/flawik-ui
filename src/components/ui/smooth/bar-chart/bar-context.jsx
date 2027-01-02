"use client";
import {
  chartRoleOf,
  flattenChartChildren,
  useChart,
  useTweenedNumbers,
  withChartRole
} from "../chart";
import * as React from "react";
import {
  autoStagger,
  groupSlot,
  staggeredProgress,
  toFiniteNumber
} from "./bar-geometry";
const BarLayoutContext = React.createContext({ stackGap: 0 });
const BarLayoutProvider = BarLayoutContext.Provider;
function useBarLayout() {
  return React.useContext(BarLayoutContext);
}
function barGroupKeys(chart) {
  return chart.series.filter((s) => s.kind === "bar").map((s) => s.key);
}
function useBarSlot(dataKey, groupGap) {
  const chart = useChart();
  const layout = useBarLayout();
  const keys = barGroupKeys(chart);
  const shared = chart.stacked;
  const slot = shared ? 0 : Math.max(0, dataKey ? keys.indexOf(dataKey) : 0);
  return groupSlot({
    bandWidth: chart.bandWidth,
    count: shared ? 1 : Math.max(1, keys.length),
    fixedWidth: layout.barWidth,
    gap: groupGap,
    slot
  });
}
function useBarRects(dataKey, options = {}) {
  const chart = useChart();
  const layout = useBarLayout();
  const {
    yAxisId = chart.seriesFor(dataKey)?.yAxisId ?? "left",
    baseKey,
    minBarHeight = 0,
    stackGap = layout.stackGap,
    groupGap = 4,
    animate = true,
    animationType = "grow",
    staggerDelay,
    slotKey
  } = options;
  const series = chart.seriesFor(dataKey);
  const stacked = chart.stacked && (series?.stackable ?? false);
  const slot = useBarSlot(slotKey ?? dataKey, groupGap);
  const vertical = chart.orientation === "vertical";
  const target = React.useMemo(() => {
    const out = [];
    const defined = [];
    chart.data.forEach((row, i) => {
      const raw = chart.valueOf(dataKey, i);
      defined.push(raw !== null);
      if (stacked) {
        const edge = chart.stackOf(dataKey, i) ?? [0, 0];
        if ((raw ?? 0) < 0) {
          out.push(edge[1], edge[0]);
        } else {
          out.push(edge[0], edge[1]);
        }
      } else {
        const base = baseKey ? toFiniteNumber(row[baseKey]) ?? 0 : 0;
        out.push(base, raw ?? base);
      }
    });
    return { defined, out };
  }, [chart, dataKey, stacked, baseKey]);
  const stackEdges = React.useMemo(() => {
    if (!stacked) {
      return null;
    }
    const keys = chart.series.filter((s) => s.stackable && s.kind === "bar" && s.yAxisId === yAxisId).map((s) => s.key);
    return chart.data.map((_, i) => {
      let top = 0;
      let bottom = 0;
      for (const key of keys) {
        const edge = chart.stackOf(key, i);
        if (!edge) {
          continue;
        }
        top = Math.max(top, edge[1], edge[0]);
        bottom = Math.min(bottom, edge[1], edge[0]);
      }
      return { bottom, top };
    });
  }, [stacked, chart, yAxisId]);
  const replace = animate ? chart.motion.replace : { ...chart.motion.replace, duration: 0 };
  const tweened = useTweenedNumbers(target.out, replace);
  const count = chart.data.length;
  const duration = animate ? chart.motion.reveal.duration : 0;
  const stagger = staggerDelay ?? autoStagger(count, duration);
  const scale = chart.valueScale(yAxisId);
  return React.useMemo(
    () => chart.data.map((_, i) => {
      const finalStart = target.out[i * 2];
      const finalEnd = target.out[i * 2 + 1];
      let lo = tweened[i * 2] ?? finalStart;
      let hi = tweened[i * 2 + 1] ?? finalEnd;
      const progress = animate ? staggeredProgress(chart.revealProgress, i, count, duration, stagger) : 1;
      if (animationType === "grow" && progress < 1) {
        if (stacked) {
          lo *= progress;
          hi *= progress;
        } else {
          hi = lo + (hi - lo) * progress;
        }
      }
      let basePixel = scale(lo);
      let endPixel = scale(hi);
      const positive = finalEnd >= finalStart;
      const { towardValue, valueEnd } = valueDirection(vertical, positive);
      let length = Math.abs(endPixel - basePixel);
      if (!stacked && minBarHeight > 0 && target.defined[i] && length < minBarHeight) {
        endPixel = basePixel + towardValue * minBarHeight;
        length = minBarHeight;
      }
      if (stacked && stackGap > 0 && finalStart !== 0 && length > stackGap) {
        basePixel += towardValue * stackGap;
        length -= stackGap;
      }
      const centre = chart.categoryAt(i) + slot.offset + slot.thickness / 2;
      const lead = centre - slot.thickness / 2;
      const low = Math.min(basePixel, endPixel);
      const edges = stackEdges?.[i];
      const outer = !edges || (positive ? finalEnd >= edges.top : finalEnd <= edges.bottom);
      return {
        basePixel,
        centre,
        defined: target.defined[i] && Number.isFinite(centre),
        end: finalEnd,
        endPixel,
        height: vertical ? length : slot.thickness,
        index: i,
        length,
        outer,
        progress,
        start: finalStart,
        thickness: slot.thickness,
        valueEnd,
        width: vertical ? slot.thickness : length,
        x: vertical ? lead : low,
        y: vertical ? low : lead
      };
    }),
    [
      chart,
      target,
      tweened,
      animate,
      count,
      duration,
      stagger,
      animationType,
      stacked,
      scale,
      vertical,
      minBarHeight,
      stackGap,
      slot,
      stackEdges
    ]
  );
}
function valueDirection(vertical, positive) {
  if (vertical) {
    return positive ? { towardValue: -1, valueEnd: "top" } : { towardValue: 1, valueEnd: "bottom" };
  }
  return positive ? { towardValue: 1, valueEnd: "right" } : { towardValue: -1, valueEnd: "left" };
}
function useRowOpacity(fadedOpacity) {
  const { activeIndex } = useChart();
  return React.useCallback(
    (index) => activeIndex !== null && activeIndex !== index ? fadedOpacity : 1,
    [activeIndex, fadedOpacity]
  );
}
function useHoverTransition(reduced = false) {
  const { motion } = useChart();
  return motion.reduced || reduced ? { duration: 0, ease: motion.hover.ease } : { duration: motion.hover.duration, ease: motion.hover.ease };
}
function BarExtentImpl(_props) {
  return null;
}
const BarExtent = withChartRole(BarExtentImpl, {
  extentProps: ["extentA", "extentB", "extentC"],
  series: "other",
  stackable: false
});
function withDefaultSeries(children, defaults) {
  const elements = flattenChartChildren(children);
  if (elements.some((element) => chartRoleOf(element)?.series)) {
    return children;
  }
  const at = elements.findIndex((element) => chartRoleOf(element)?.axis);
  const index = at === -1 ? elements.length : at;
  return [
    ...elements.slice(0, index),
    <React.Fragment key="bar-default-series">{defaults}</React.Fragment>,
    ...elements.slice(index)
  ];
}
export {
  BarExtent,
  BarLayoutProvider,
  barGroupKeys,
  useBarLayout,
  useBarRects,
  useBarSlot,
  useHoverTransition,
  useRowOpacity,
  withDefaultSeries
};
