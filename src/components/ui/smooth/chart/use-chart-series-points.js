"use client";
import * as React from "react";
import { useChart } from "./chart-context";
import { useTweenedNumbers } from "./chart-motion";
function useSeriesPoints(dataKey, options = {}) {
  const chart = useChart();
  const { yAxisId = "left", baseKey } = options;
  const series = chart.seriesFor(dataKey);
  const stacked = chart.stacked && series?.stackable;
  const scale = chart.valueScale(yAxisId);
  const [lo] = scale.domain();
  const baseline = Math.max(lo, Math.min(0, scale.domain()[1]));
  const target = React.useMemo(() => {
    const top = [];
    const bottom = [];
    const defined = [];
    chart.data.forEach((_, i) => {
      const raw = chart.valueOf(dataKey, i);
      const edge = stacked ? chart.stackOf(dataKey, i) : null;
      const base = baseKey ? chart.valueOf(baseKey, i) : null;
      defined.push(raw !== null);
      top.push(edge ? edge[1] : raw ?? 0);
      bottom.push(edge ? edge[0] : base ?? baseline);
    });
    return { bottom, defined, top };
  }, [chart, dataKey, stacked, baseKey, baseline]);
  const tweened = useTweenedNumbers(
    [...target.top, ...target.bottom],
    chart.motion.replace
  );
  const n = target.top.length;
  return React.useMemo(
    () => target.top.map((_, i) => {
      const top = tweened[i] ?? target.top[i];
      const bottom = tweened[n + i] ?? target.bottom[i];
      const a = chart.toPixel(i, top, yAxisId);
      const b = chart.toPixel(i, bottom, yAxisId);
      const vertical = chart.orientation === "vertical";
      return {
        defined: target.defined[i],
        x: a.x,
        y: vertical ? a.y : a.x,
        y0: vertical ? b.y : b.x
      };
    }),
    [target, tweened, n, chart, yAxisId]
  );
}
export {
  useSeriesPoints
};
