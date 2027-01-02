"use client";
import {
  CartesianChart,
  chartRoleOf
} from "../chart";
import {
  hasContinuousX,
  insetXDomain,
  normalizeScatterFamilyChildren,
  useScatterFamilyMessages
} from "../scatter-chart";
import * as React from "react";
import {
  ComposedBarLayoutContext
} from "./composed-bar";
function ComposedChart({
  barSize,
  maxBarSize,
  barGap = 4,
  stackGap = 0,
  barEdgeInset = true,
  children,
  data,
  xDataKey = "date",
  xDomain,
  ...props
}) {
  const messages = useScatterFamilyMessages(props.messages);
  const rows = React.useMemo(() => Array.isArray(data) ? data : [], [data]);
  const normalized = React.useMemo(
    () => normalizeScatterFamilyChildren(children, { candleName: messages.close }),
    [children, messages.close]
  );
  const hasBars = normalized.some((el) => {
    const kind = chartRoleOf(el)?.series;
    return kind === "bar" || kind === "candlestick";
  });
  const continuous = hasContinuousX(rows, xDataKey);
  const insetDomain = React.useMemo(
    () => !xDomain && hasBars && barEdgeInset && continuous ? insetXDomain(rows, xDataKey, 0.5) : void 0,
    [xDomain, hasBars, barEdgeInset, continuous, rows, xDataKey]
  );
  const layout = React.useMemo(
    () => ({ barGap, barSize, maxBarSize, stackGap }),
    [barSize, maxBarSize, barGap, stackGap]
  );
  return <ComposedBarLayoutContext.Provider value={layout}>
      <CartesianChart
    {...props}
    data={rows}
    xDataKey={xDataKey}
    xDomain={xDomain ?? insetDomain}
    options={{
      bandOuterPadding: hasBars && barEdgeInset && !continuous ? 0.5 : void 0,
      name: "composed-chart",
      skeleton: hasBars ? "bars" : "line"
    }}
  >
        {normalized}
      </CartesianChart>
    </ComposedBarLayoutContext.Provider>;
}
import { Area } from "../area-chart";
import { Line } from "../line-chart";
import {
  Scatter
} from "../scatter-chart";
import { SeriesBar } from "./composed-bar";
var stdin_default = ComposedChart;
export {
  Area,
  ComposedChart,
  Line,
  Scatter,
  SeriesBar,
  stdin_default as default
};
