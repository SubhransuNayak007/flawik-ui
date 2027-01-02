import React from "react";
"use client";
import {
  PatternPreset,
  paletteColor,
  useChartId
} from "./smooth/chart";
import { ShaderReveal } from "./smooth/chart-shader-reveal";
import PieChart, {
  PieCenter,
  PieSlice,
  PieTicks
} from "./smooth/pie-chart";
import { useMemo, useState } from "react";
import {
  DemoOptionButton,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const CATEGORIES = ["Logistics", "Software", "Facilities", "Travel"];
const BASE_SPEND = [42800, 31200, 18400, 9600];
const SLICE_PATTERNS = [
  "diagonal-up",
  "dots",
  "horizontal-dense",
  "checkerboard-sm"
];
const STYLE_OPTIONS = [
  { label: "Donut", value: "donut" },
  { label: "Pie", value: "pie" },
  { label: "Ticks", value: "ticks" }
];
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const buildSpend = (seed) => CATEGORIES.map((label, index) => ({
  label,
  value: Math.round(
    BASE_SPEND[index] * (1 + Math.sin((index + 1) * 1.9 + seed * 2.7) * 0.22)
  )
}));
const PieChartDemo = () => {
  const [seed, setSeed] = useState(0);
  const [style, setStyle] = useState("donut");
  const [status, setStatus] = useState("ready");
  const data = useMemo(() => buildSpend(seed), [seed]);
  const hole = style === "pie" ? 0 : 72;
  const fx = useChartEffect();
  const id = useChartId("pie-demo");
  const roles = data.map((_, index) => paletteColor(index));
  const sliceFill = (index) => fx.effect === "pattern" ? `url(#${id}-pattern-${index})` : void 0;
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-xs">
        <PieChart
    aria-label="Operating spend by category this quarter"
    cornerRadius={style === "donut" ? 4 : 0}
    data={data}
    innerRadius={hole}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    padAngle={style === "donut" ? 0.02 : 0}
    status={status}
    summary="Logistics is the largest share of spend, followed by software; travel is the smallest."
    valueFormat={{
      currency: "USD",
      maximumFractionDigits: 0,
      style: "currency"
    }}
  >
          {fx.effect === "pattern" ? roles.map((role, index) => <PatternPreset
    color={role}
    id={`${id}-pattern-${index}`}
    key={role}
    preset={SLICE_PATTERNS[index % SLICE_PATTERNS.length]}
  />) : null}
          {fx.effect === "shader" ? <ShaderReveal blend="normal" effect={fx.shader} /> : null}
          {style === "ticks" ? <PieTicks /> : data.map((slice, index) => <PieSlice
    dither={fx.effect === "dither"}
    fill={sliceFill(index)}
    index={index}
    key={slice.label}
  />)}
          {style === "pie" ? null : <PieCenter defaultLabel="Total spend" />}
        </PieChart>
      </div>
      <DemoOptionsPanel>
        <ChartEffectOptions state={fx} />
        <DemoOptionSelect
    label="Style"
    onValueChange={(value) => setStyle(value)}
    options={STYLE_OPTIONS}
    value={style}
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
var stdin_default = PieChartDemo;
export {
  PieChartDemo,
  stdin_default as default
};
