import React from "react";
"use client";
import {
  ChartBand,
  ChartGrid,
  ChartLegend,
  ChartTooltip,
  ChartXAxis,
  ChartYAxis,
  PatternPreset,
  useChartId
} from "./smooth/chart";
import { ChartDitherPattern } from "./smooth/chart-dither-pattern";
import ChartShaderReveal from "./smooth/chart-shader-reveal";
import LineChart, { Line } from "./smooth/line-chart";
import { useMemo, useState } from "react";
import {
  DemoOptionButton,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const BOOKED_MONTHS = 8;
const MONTHS = 12;
const BASE_REVENUE = [
  41200,
  43900,
  42100,
  47800,
  51300,
  50200,
  55600,
  58900,
  61400,
  63200,
  66800,
  71500
];
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const wobble = (month, seed) => Math.sin((month + 1) * 1.7 + seed * 2.3) * 0.06;
const buildRows = (seed) => Array.from({ length: MONTHS }, (_, month) => {
  const revenue = Math.round(BASE_REVENUE[month] * (1 + wobble(month, seed)));
  const ahead = month - BOOKED_MONTHS + 1;
  const spread = ahead >= 0 ? revenue * 0.035 * ahead : null;
  return {
    date: new Date(2026, month, 1),
    high: spread === null ? null : Math.round(revenue + spread),
    low: spread === null ? null : Math.round(revenue - spread),
    revenue,
    target: 45e3 + month * 2400
  };
});
const LineChartDemo = () => {
  const [seed, setSeed] = useState(0);
  const [status, setStatus] = useState("ready");
  const data = useMemo(() => buildRows(seed), [seed]);
  const fx = useChartEffect();
  const id = useChartId("line-demo");
  let revenueFill;
  if (fx.effect === "dither") {
    revenueFill = `url(#${id}-dither)`;
  } else if (fx.effect === "pattern") {
    revenueFill = `url(#${id}-pattern)`;
  }
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <LineChart
    aria-label="Monthly revenue against target, 2026"
    aspectRatio="16 / 9"
    data={data}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    status={status}
    summary="Revenue stays under target until May, then pulls ahead. September to December are forecast, with the likely range shaded."
    valueFormat={{
      currency: "USD",
      maximumFractionDigits: 0,
      style: "currency"
    }}
    xFormat={{ month: "short" }}
  >
          <ChartGrid />
          <ChartBand
    fill="chart-1"
    fillOpacity={0.12}
    label="Forecast range"
    lowerKey="low"
    upperKey="high"
  />
          {fx.effect === "dither" ? <ChartDitherPattern
    color="chart-1"
    from={0.9}
    id={`${id}-dither`}
    kind="linear"
    to={0}
  /> : null}
          {fx.effect === "pattern" ? <PatternPreset
    color="chart-1"
    id={`${id}-pattern`}
    opacity={0.5}
    preset="diagonal-up"
  /> : null}
          <Line
    dashFromIndex={BOOKED_MONTHS - 1}
    dataKey="revenue"
    fill={revenueFill}
    name="Revenue"
  />
          <Line
    color="comparison"
    dataKey="target"
    name="Target"
    showHighlight={false}
    strokeDasharray="2 4"
    strokeWidth={1.5}
  />
          {fx.effect === "shader" ? <ChartShaderReveal blend="normal" effect={fx.shader} fill={false} /> : null}
          <ChartXAxis />
          <ChartYAxis />
          <ChartTooltip />
          <ChartLegend />
        </LineChart>
      </div>
      <DemoOptionsPanel>
        <ChartEffectOptions state={fx} />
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
var stdin_default = LineChartDemo;
export {
  LineChartDemo,
  stdin_default as default
};
