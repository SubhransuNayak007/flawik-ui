import React from "react";
"use client";
import BarChart, {
  Bar,
  BarLollipop,
  BarXAxis,
  BarYAxis
} from "./smooth/bar-chart";
import {
  ChartGrid,
  ChartLegend,
  ChartTooltip,
  PatternPreset,
  useChartId
} from "./smooth/chart";
import { ChartDitherPattern } from "./smooth/chart-dither-pattern";
import { ShaderReveal } from "./smooth/chart-shader-reveal";
import { useMemo, useState } from "react";
import {
  DemoOptionButton,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const REGIONS = [
  { name: "North America", newBusiness: 182e3, renewals: 241e3 },
  { name: "Europe", newBusiness: 149e3, renewals: 198e3 },
  { name: "Latin America", newBusiness: 71e3, renewals: 64e3 },
  { name: "Asia Pacific", newBusiness: 128e3, renewals: 117e3 },
  { name: "Middle East", newBusiness: 46e3, renewals: 39e3 }
];
const LAYOUT_OPTIONS = [
  { label: "Grouped", value: "grouped" },
  { label: "Stacked", value: "stacked" },
  { label: "Horizontal", value: "horizontal" },
  { label: "Lollipop", value: "lollipop" }
];
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const wobble = (index, seed) => 1 + Math.sin((index + 1) * 2.1 + seed * 1.9) * 0.14;
const buildRows = (seed) => REGIONS.map((region, index) => ({
  name: region.name,
  newBusiness: Math.round(region.newBusiness * wobble(index, seed)),
  renewals: Math.round(region.renewals * wobble(index + 3, seed))
}));
const BarChartDemo = () => {
  const [layout, setLayout] = useState("grouped");
  const [seed, setSeed] = useState(0);
  const [status, setStatus] = useState("ready");
  const data = useMemo(() => buildRows(seed), [seed]);
  const horizontal = layout === "horizontal";
  const fx = useChartEffect();
  const id = useChartId("bar-demo");
  const dither = fx.effect === "dither";
  const patternFill = (index) => fx.effect === "pattern" ? `url(#${id}-pattern-${index})` : void 0;
  const lollipopFill = () => {
    if (fx.effect === "dither") {
      return `url(#${id}-dither)`;
    }
    return patternFill(0);
  };
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <BarChart
    aria-label="Bookings by region, third quarter"
    aspectRatio="16 / 9"
    data={data}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    orientation={horizontal ? "horizontal" : "vertical"}
    stackGap={layout === "stacked" ? 2 : 0}
    stacked={layout === "stacked"}
    status={status}
    summary="North America books the most, with renewals ahead of new business. Latin America and Asia Pacific win more new business than they renew."
    valueFormat={{
      compact: true,
      currency: "USD",
      maximumFractionDigits: 0,
      style: "currency"
    }}
  >
          <ChartGrid />
          {fx.effect === "pattern" ? <>
              <PatternPreset
    color="chart-1"
    id={`${id}-pattern-0`}
    preset="diagonal-up"
  />
              <PatternPreset
    color="chart-2"
    id={`${id}-pattern-1`}
    preset="dots"
  />
            </> : null}
          {fx.effect === "dither" && layout === "lollipop" ? <ChartDitherPattern
    cell={2}
    color="chart-1"
    from={0.6}
    id={`${id}-dither`}
    kind="flat"
  /> : null}
          {layout === "lollipop" ? <BarLollipop
    dataKey="renewals"
    fill={lollipopFill()}
    name="Renewals"
  /> : <>
              <Bar
    dataKey="renewals"
    dither={dither}
    fill={patternFill(0)}
    name="Renewals"
  />
              <Bar
    dataKey="newBusiness"
    dither={dither}
    fill={patternFill(1)}
    name="New business"
  />
            </>}
          {fx.effect === "shader" ? <ShaderReveal blend="normal" effect={fx.shader} /> : null}
          <BarXAxis />
          <BarYAxis />
          <ChartTooltip />
          <ChartLegend />
        </BarChart>
      </div>
      <DemoOptionsPanel>
        <ChartEffectOptions state={fx} />
        <DemoOptionSelect
    label="Layout"
    onValueChange={(value) => setLayout(value)}
    options={LAYOUT_OPTIONS}
    value={layout}
  />
        <DemoOptionSelect
    label="State"
    onValueChange={(value) => setStatus(value)}
    options={STATUS_OPTIONS}
    value={status}
  />
        <DemoOptionButton onClick={() => setSeed((value) => value + 1)}>
          New data
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
};
var stdin_default = BarChartDemo;
export {
  BarChartDemo,
  stdin_default as default
};
