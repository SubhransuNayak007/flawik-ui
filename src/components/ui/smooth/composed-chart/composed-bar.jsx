"use client";
import {
  chartColorAlpha,
  chartColorVar,
  isChartColor,
  useChart,
  useSeriesPoints,
  withChartRole
} from "../chart";
import * as React from "react";
const DEFAULT_LAYOUT = { barGap: 4, stackGap: 0 };
const ComposedBarLayoutContext = React.createContext(DEFAULT_LAYOUT);
const SLOT_FILL = 0.8;
function barPath(x, width, y, y0, radius) {
  const top = Math.min(y, y0);
  const height = Math.abs(y0 - y);
  const r = Math.max(0, Math.min(radius, width / 2, height));
  if (r === 0) {
    return `M${x},${top}h${width}v${height}h${-width}Z`;
  }
  if (y <= y0) {
    return `M${x},${top + height}V${top + r}Q${x},${top} ${x + r},${top}H${x + width - r}Q${x + width},${top} ${x + width},${top + r}V${top + height}Z`;
  }
  return `M${x},${top}V${top + height - r}Q${x},${top + height} ${x + r},${top + height}H${x + width - r}Q${x + width},${top + height} ${x + width},${top + height - r}V${top}Z`;
}
function SeriesBarImpl({
  dataKey,
  yAxisId = "left",
  color,
  fill,
  fillOpacity = 1,
  radius = 6,
  fadedOpacity = 0.5,
  animate = true,
  className
}) {
  const chart = useChart();
  const layout = React.useContext(ComposedBarLayoutContext);
  const series = chart.seriesFor(dataKey);
  const index = series?.index ?? 0;
  const customPaint = fill !== void 0 && !isChartColor(fill) ? fill : null;
  const role = (isChartColor(fill) ? fill : void 0) ?? color ?? series?.color;
  let paint = chartColorVar(role, index);
  if (customPaint) {
    paint = customPaint;
  } else if (fillOpacity < 1) {
    paint = chartColorAlpha(role, fillOpacity, index);
  }
  const points = useSeriesPoints(dataKey, { yAxisId });
  const barKeys = chart.series.filter((s) => s.kind === "bar").map((s) => s.key);
  const slotted = chart.stacked ? 1 : Math.max(1, barKeys.length);
  const position = chart.stacked ? 0 : Math.max(0, barKeys.indexOf(dataKey));
  const slot = React.useMemo(() => {
    const xs = [
      ...new Set(
        chart.data.map((_, i) => chart.categoryAt(i)).filter(Number.isFinite)
      )
    ].sort((a, b) => a - b);
    let gap = Number.POSITIVE_INFINITY;
    for (let i = 1; i < xs.length; i += 1) {
      if (xs[i] - xs[i - 1] > 0) {
        gap = Math.min(gap, xs[i] - xs[i - 1]);
      }
    }
    return chart.xKind === "band" || !Number.isFinite(gap) ? chart.bandWidth : gap;
  }, [chart]);
  const available = slot * SLOT_FILL - layout.barGap * (slotted - 1);
  const width = Math.max(
    1,
    layout.barSize ?? Math.min(
      layout.maxBarSize ?? Number.POSITIVE_INFINITY,
      available / slotted
    )
  );
  const groupWidth = width * slotted + layout.barGap * (slotted - 1);
  const grow = animate ? chart.revealProgress : 1;
  const active = chart.activeIndex;
  const { hover } = chart.motion;
  const transition = chart.motion.reduced ? void 0 : `opacity ${hover.duration}s cubic-bezier(${hover.ease.join(",")})`;
  const inset = chart.stacked ? layout.stackGap / 2 : 0;
  return <g data-slot="chart-series-bar" data-series={dataKey} className={className}>
      {points.map((point, i) => {
    if (!(point.defined && Number.isFinite(point.x) && Number.isFinite(point.y) && Number.isFinite(point.y0))) {
      return null;
    }
    const x = point.x - groupWidth / 2 + position * (width + layout.barGap);
    let y = point.y0 + (point.y - point.y0) * grow;
    let { y0 } = point;
    if (inset && Math.abs(y - y0) > inset * 2) {
      const dir = y < y0 ? 1 : -1;
      y += dir * inset;
      y0 -= dir * inset;
    }
    return <path
      key={i}
      data-mark="bar"
      d={barPath(x, width, y, y0, radius)}
      fill={paint}
      fillOpacity={customPaint && fillOpacity < 1 ? fillOpacity : void 0}
      opacity={active !== null && active !== i ? fadedOpacity : 1}
      style={{ transition }}
    />;
  })}
    </g>;
}
const SeriesBar = withChartRole(SeriesBarImpl, {
  series: "bar",
  stackable: true
});
export {
  ComposedBarLayoutContext,
  SeriesBar
};
