"use client";
import {
  chartColorVar,
  paletteColor
} from "../chart";
import * as React from "react";
const defaultRadialLayout = {
  axisLabel: 0.885,
  bandInner: 0.408,
  bandOuter: 0.83,
  center: 0.37,
  scrubberOuter: 0.895,
  tickInner: 0.38,
  tickMajorOuter: 0.405,
  tickMinorOuter: 0.393
};
const RadialChartContext = React.createContext(
  null
);
const RadialChartProvider = RadialChartContext.Provider;
function useRadialChart() {
  const value = React.useContext(RadialChartContext);
  if (!value) {
    throw new Error("useRadialChart must be used inside a RadialChart.");
  }
  return value;
}
function withRadialPart(component, part) {
  const marked = component;
  marked.radialPart = part;
  return marked;
}
function radialPartOf(element) {
  const type = element.type;
  return (typeof type === "function" || typeof type === "object" ? type?.radialPart : void 0) ?? "svg";
}
function radialSeriesColor(color, index) {
  return chartColorVar(color, index);
}
function resolveRadialSeries(series) {
  return series.map((s, index) => ({
    ...s,
    color: s.color ?? paletteColor(index),
    index,
    label: s.label ?? s.dataKey,
    opacity: s.opacity ?? 1,
    rampFrom: s.rampFrom ?? 1
  }));
}
function seriesOpacity(chart, key, base, faded) {
  if (chart.hoveredSeries === null || chart.hoveredSeries === key) {
    return base;
  }
  return base * faded;
}
function radialTimeOf(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value.getTime();
  }
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === "string") {
    const t = Date.parse(value);
    return Number.isNaN(t) ? null : t;
  }
  return null;
}
export {
  RadialChartProvider,
  defaultRadialLayout,
  radialPartOf,
  radialSeriesColor,
  radialTimeOf,
  resolveRadialSeries,
  seriesOpacity,
  useRadialChart,
  withRadialPart
};
