import React from "react";
"use client";
import {
  ChartCenterStat,
  formatNumber
} from "../chart";
import {
  radialNumberAt,
  useRadialMessages
} from "../polar-chart";
import { useRadialChart, withRadialPart } from "./radial-context";
function RadialCenterImpl({
  defaultLabel,
  formatOptions,
  prefix,
  suffix,
  className,
  valueClassName,
  labelClassName,
  children,
  fit = true,
  ...props
}) {
  const chart = useRadialChart();
  const messages = useRadialMessages();
  const index = chart.hoveredIndex;
  const datum = index === null ? null : chart.data[index] ?? null;
  const values = {};
  if (datum) {
    for (const s of chart.series) {
      values[s.dataKey] = radialNumberAt(datum, s.dataKey) ?? 0;
    }
  }
  const state = {
    datum,
    index,
    isFuture: index === null ? false : Boolean(chart.futureBins[index]),
    label: index === null ? null : chart.binLabel(index),
    totals: chart.totals,
    values
  };
  const sum = Object.values(datum ? values : chart.totals).reduce(
    (a, b) => a + b,
    0
  );
  const text = formatOptions ? formatNumber(sum, formatOptions, chart.format.locale) : chart.format.value(sum);
  const compact = formatOptions ? formatNumber(
    sum,
    { ...formatOptions, compact: true },
    chart.format.locale
  ) : chart.format.tick(sum);
  const affix = (s) => `${prefix ?? ""}${s}${suffix ?? ""}`;
  return <ChartCenterStat
    {...props}
    data-slot="radial-center"
    radius={chart.centerRadius}
    fit={fit}
    value={children ? void 0 : affix(text)}
    compactValue={children ? void 0 : affix(compact)}
    label={children ? void 0 : state.label ?? defaultLabel ?? messages.total}
    className={className}
    valueClassName={valueClassName}
    labelClassName={labelClassName}
  >
      {children ? children(state) : null}
    </ChartCenterStat>;
}
const RadialCenter = withRadialPart(RadialCenterImpl, "center");
export {
  RadialCenter
};
