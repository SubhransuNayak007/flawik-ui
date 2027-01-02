"use client";
import {
  CartesianChart,
  flattenChartChildren,
  useChartFormat
} from "../chart";
import * as React from "react";
import {
  BarExtent,
  BarLayoutProvider
} from "./bar-context";
const LABEL_CHAR_WIDTH = 7;
const CATEGORY_AXIS_GAP = 16;
function BarChart(props) {
  return <BarChartRoot {...props} chartName="bar-chart" />;
}
function BarChartRoot({
  chartName,
  xDataKey = "name",
  barGap = 0.2,
  barWidth,
  orientation = "vertical",
  stackGap = 0,
  squareSnap,
  margin,
  children,
  data,
  announceValues,
  ...props
}) {
  const format = useChartFormat({
    formatX: props.formatX,
    xFormat: props.xFormat
  });
  const elements = flattenChartChildren(children);
  const extents = [];
  let categoryAxis = false;
  elements.forEach((element, i) => {
    const type = element.type;
    if (type?.barCategoryAxis) {
      categoryAxis = true;
    }
    const keys = type?.barExtentKeys?.(element.props).filter(Boolean) ?? [];
    if (!keys.length) {
      return;
    }
    extents.push(
      <BarExtent
        key={`bar-extent-${i}`}
        dataKey={keys[0]}
        extentA={keys[1]}
        extentB={keys[2]}
        extentC={keys[3]}
        hideFromTooltip
      />
    );
  });
  const rows = Array.isArray(data) ? data : [];
  let resolvedMargin = margin;
  if (orientation === "horizontal" && categoryAxis && margin?.left === void 0) {
    const longest = rows.reduce((max, row) => {
      const v = row[xDataKey];
      const text = v instanceof Date || typeof v === "number" || typeof v === "string" ? format.x(v) : String(v ?? "");
      return Math.max(max, text.length);
    }, 1);
    resolvedMargin = {
      ...margin,
      left: 8 + Math.min(160, longest * LABEL_CHAR_WIDTH) + CATEGORY_AXIS_GAP
    };
  }
  const layout = React.useMemo(
    () => ({ barWidth, squareSnap, stackGap }),
    [barWidth, stackGap, squareSnap]
  );
  return <BarLayoutProvider value={layout}>
      <CartesianChart
    {...props}
    data={rows}
    xDataKey={xDataKey}
    margin={resolvedMargin}
    options={{
      announceValues,
      bandPadding: Math.min(0.95, Math.max(0, barGap)),
      name: chartName,
      orientation,
      skeleton: "bars",
      xScale: "band"
    }}
  >
        {children}
        {extents}
      </CartesianChart>
    </BarLayoutProvider>;
}
function BarChartLoading({ data = [], ...props }) {
  return <BarChart {...props} data={data} status="loading" />;
}
import { Bar, useRowColor } from "./bar";
import { BarXAxis, BarYAxis } from "./bar-axes";
import {
  BarExtent as BarExtent2,
  BarLayoutProvider as BarLayoutProvider2,
  useBarLayout,
  withDefaultSeries
} from "./bar-context";
import {
  BarDepthBack,
  BarDepthFront,
  BarDepthProvider,
  BarPulse
} from "./bar-depth";
import { toFiniteNumber } from "./bar-geometry";
import { BarLollipop } from "./bar-lollipop";
import { barChartMessages, useBarChartMessages } from "./bar-messages";
import { BarColumnTrack, BarSquares, squareColumn } from "./bar-squares";
import { BarTick, BarWhisker } from "./bar-whisker";
var stdin_default = BarChart;
export {
  Bar,
  BarChart,
  BarChartLoading,
  BarChartRoot,
  BarColumnTrack,
  BarDepthBack,
  BarDepthFront,
  BarDepthProvider,
  BarExtent2 as BarExtent,
  BarLayoutProvider2 as BarLayoutProvider,
  BarLollipop,
  BarPulse,
  BarSquares,
  BarTick,
  BarWhisker,
  BarXAxis,
  BarYAxis,
  barChartMessages,
  stdin_default as default,
  squareColumn,
  toFiniteNumber,
  useBarChartMessages,
  useBarLayout,
  useRowColor,
  withDefaultSeries
};
