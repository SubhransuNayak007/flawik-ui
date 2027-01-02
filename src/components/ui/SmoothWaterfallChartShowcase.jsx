import React from "react";
"use client";
import { BarXAxis, BarYAxis } from "./smooth/bar-chart";
import {
  ChartGrid,
  ChartTooltip
} from "./smooth/chart";
import { ShaderReveal } from "./smooth/chart-shader-reveal";
import WaterfallChart, {
  useWaterfallTooltipRows
} from "./smooth/waterfall-chart";
import { useMemo, useState } from "react";
import {
  DemoOptionButton,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const STEPS = [
  { name: "2025 revenue", total: true, value: 42e5 },
  { name: "New customers", value: 115e4 },
  { name: "Expansion", value: 64e4 },
  { name: "Price change", value: 31e4 },
  { name: "Churn", value: -82e4 },
  { name: "Downgrades", value: -27e4 },
  { name: "2026 revenue", total: true }
];
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const wobble = (index, seed) => 1 + Math.sin((index + 1) * 1.3 + seed * 2.7) * 0.22;
const buildRows = (seed) => STEPS.map(
  (step, index) => step.total || step.value === void 0 ? step : { ...step, value: Math.round(step.value * wobble(index, seed)) }
);
const WaterfallChartDemo = () => {
  const [seed, setSeed] = useState(0);
  const [status, setStatus] = useState("ready");
  const data = useMemo(() => buildRows(seed), [seed]);
  const tooltipRows = useWaterfallTooltipRows();
  const fx = useChartEffect();
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <WaterfallChart
    aria-label="Revenue bridge from 2025 to 2026"
    aspectRatio="16 / 9"
    data={data}
    dither={fx.effect === "dither" ? { cell: 2, gap: 1 } : void 0}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    pattern={fx.effect === "pattern" ? "diagonal-up" : void 0}
    status={status}
    summary="Revenue grows from 2025 to 2026: new customers and expansion add more than churn and downgrades take away."
    valueFormat={{
      compact: true,
      currency: "USD",
      maximumFractionDigits: 1,
      style: "currency"
    }}
  >
          <ChartGrid />
          <BarXAxis />
          <BarYAxis />
          <ChartTooltip rows={tooltipRows} />
          {fx.effect === "shader" ? <ShaderReveal blend="normal" effect={fx.shader} /> : null}
        </WaterfallChart>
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
var stdin_default = WaterfallChartDemo;
export {
  WaterfallChartDemo,
  stdin_default as default
};
