"use client";
import {
  Bar,
  BarChartRoot,
  useBarChartMessages,
  withDefaultSeries
} from "../bar-chart";
import * as React from "react";
import { waterfallData } from "./waterfall-data";
function WaterfallChart({
  data,
  valueKey,
  totalKey,
  colors,
  children,
  dither,
  fill,
  pattern,
  ...props
}) {
  const messages = useBarChartMessages(props.messages);
  const colorsKey = JSON.stringify(colors ?? null);
  const rows = React.useMemo(
    () => waterfallData(Array.isArray(data) ? data : [], {
      colors: colorsKey === "null" ? void 0 : JSON.parse(colorsKey),
      totalKey,
      valueKey
    }),
    [data, valueKey, totalKey, colorsKey]
  );
  const announceValues = React.useCallback(
    (d) => {
      const end = Number(d.waterfallEnd);
      const start = Number(d.waterfallStart);
      return d.waterfallKind === "total" ? [
        {
          label: messages.waterfallTotal,
          value: Number.isFinite(end) ? end : null
        }
      ] : [
        {
          label: messages.waterfallChange,
          value: Number.isFinite(end) && Number.isFinite(start) ? end - start : null
        }
      ];
    },
    [messages]
  );
  return <BarChartRoot
    {...props}
    data={rows}
    chartName="waterfall-chart"
    announceValues={announceValues}
  >
      {withDefaultSeries(
    children,
    <Bar
      dataKey="waterfallEnd"
      baseKey="waterfallStart"
      colorKey="waterfallColor"
      name={messages.waterfallTotal}
      dither={dither}
      fill={fill}
      lineCap={4}
      pattern={pattern}
    />
  )}
    </BarChartRoot>;
}
function useWaterfallTooltipRows(overrides) {
  const messages = useBarChartMessages(overrides);
  return React.useCallback(
    (point) => {
      const d = point.datum;
      const end = Number(d.waterfallEnd);
      const color = d.waterfallColor;
      return d.waterfallKind === "total" ? [{ color, key: "total", label: messages.waterfallTotal, value: end }] : [
        {
          color,
          key: "change",
          label: messages.waterfallChange,
          value: end - Number(d.waterfallStart)
        }
      ];
    },
    [messages]
  );
}
var stdin_default = WaterfallChart;
export {
  WaterfallChart,
  stdin_default as default,
  useWaterfallTooltipRows
};
