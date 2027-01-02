import React from "react";
"use client";
import {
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
import ScatterChart, { Scatter } from "./smooth/scatter-chart";
import { useMemo, useState } from "react";
import {
  DemoOptionButton,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const DEALS = 28;
const DIMMING_OPTIONS = [
  { label: "Fade", value: "opacity" },
  { label: "Blur", value: "blur" }
];
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const unit = (deal, salt) => {
  const x = Math.sin(deal * 91.17 + salt * 13.31) * 1e4;
  return x - Math.floor(x);
};
const buildRows = (seed) => Array.from({ length: DEALS }, (_, deal) => {
  const enterprise = deal % 3 === 0;
  const cycle = Math.round(
    (enterprise ? 60 : 18) + unit(deal, seed) * (enterprise ? 90 : 50)
  );
  const size = Math.round(
    (enterprise ? 38e3 : 6e3) + cycle * (enterprise ? 520 : 240) * (0.7 + unit(deal, seed + 7) * 0.6)
  );
  return {
    cycle,
    enterprise: enterprise ? size : null,
    midMarket: enterprise ? null : size
  };
}).sort((a, b) => a.cycle - b.cycle);
const ScatterChartDemo = () => {
  const [dimming, setDimming] = useState("opacity");
  const [seed, setSeed] = useState(0);
  const [status, setStatus] = useState("ready");
  const data = useMemo(() => buildRows(seed), [seed]);
  const fx = useChartEffect();
  const id = useChartId("scatter-demo");
  const textured = fx.effect === "dither" || fx.effect === "pattern";
  const pointFill = (index) => {
    if (fx.effect === "dither") {
      return `url(#${id}-dither-${index})`;
    }
    return fx.effect === "pattern" ? `url(#${id}-pattern-${index})` : void 0;
  };
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <ScatterChart
    aria-label="Deal size against sales cycle length"
    aspectRatio="16 / 9"
    data={data}
    formatX={(value) => `${value} d`}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    status={status}
    summary="Deal size grows with the length of the sales cycle. Enterprise deals are larger and take two to five months; mid-market deals close within two months."
    valueFormat={{
      compact: true,
      currency: "USD",
      maximumFractionDigits: 0,
      style: "currency"
    }}
    xDataKey="cycle"
  >
          <ChartGrid />
          {fx.effect === "dither" ? <ChartDitherPattern
    cell={2}
    colors={["chart-1", "chart-2"]}
    from={0.55}
    id={`${id}-dither`}
    kind="flat"
  /> : null}
          {fx.effect === "pattern" ? <>
              <PatternPreset
    color="chart-1"
    id={`${id}-pattern-0`}
    preset="diagonal-up-dense"
  />
              <PatternPreset
    color="chart-2"
    id={`${id}-pattern-1`}
    preset="checkerboard-xs"
  />
            </> : null}
          <Scatter
    dataKey="midMarket"
    fill={pointFill(0)}
    inactiveMode={dimming}
    name="Mid-market"
    radius={textured ? 8 : void 0}
    strokeWidth={textured ? 1 : void 0}
  />
          <Scatter
    dataKey="enterprise"
    fill={pointFill(1)}
    inactiveMode={dimming}
    name="Enterprise"
    radius={textured ? 10 : 6}
    strokeWidth={textured ? 1 : void 0}
  />
          {fx.effect === "shader" ? <ChartShaderReveal blend="normal" effect={fx.shader} /> : null}
          <ChartXAxis />
          <ChartYAxis />
          <ChartTooltip />
          <ChartLegend />
        </ScatterChart>
      </div>
      <DemoOptionsPanel>
        <ChartEffectOptions state={fx} />
        <DemoOptionSelect
    label="Others"
    onValueChange={(value) => setDimming(value)}
    options={DIMMING_OPTIONS}
    value={dimming}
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
var stdin_default = ScatterChartDemo;
export {
  ScatterChartDemo,
  stdin_default as default
};
